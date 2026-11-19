import { mkdir, rename, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

export function selectSeason(context, season) {
  const selected = season
    ? context.find((item) => item.id === season || item.descripcion === season)
    : context.find((item) => item.actual);

  if (!selected) {
    throw new Error(`Season not found: ${season ?? "current"}`);
  }

  return selected;
}

export function selectFederation(season, federationId) {
  const selected = federationId
    ? season.federaciones?.find((item) => item.id === federationId)
    : season.federaciones?.[0];

  if (!selected) {
    throw new Error(`Federation not found: ${federationId ?? "default"}`);
  }

  return selected;
}

export async function mapWithConcurrency(items, concurrency, mapper) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < items.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await mapper(items[index], index);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, () => worker()),
  );
  return results;
}

export function getTournamentStats(tournaments) {
  return tournaments.reduce(
    (stats, tournament) => {
      const phases = tournament.detail?.fases ?? [];
      const zones = phases.flatMap((phase) => phase.zonas ?? []);
      stats.matches += zones.reduce(
        (count, zone) => count + (zone.partidos?.length ?? 0),
        0,
      );
      stats.standingsRows += zones.reduce(
        (count, zone) => count + (zone.tabla?.length ?? 0),
        0,
      );
      stats.scorers += tournament.detail?.goleadores?.length ?? 0;
      return stats;
    },
    { matches: 0, standingsRows: 0, scorers: 0 },
  );
}

export async function scrapeAhba({
  client,
  season,
  federationId,
  branch,
  categoryId,
  includeDetails = false,
  limit,
  concurrency = 3,
  onProgress = () => {},
}) {
  const [context, clubs] = await Promise.all([
    client.getContext(),
    client.getClubs(),
  ]);
  const selectedSeason = selectSeason(context, season);
  const federation = selectFederation(selectedSeason, federationId);
  const branches = (federation.ramas ?? []).filter(
    (item) => !branch || branch === "all" || item.key === branch,
  );

  if (branches.length === 0) {
    throw new Error(`Branch not found: ${branch}`);
  }

  const tournaments = [];
  for (const selectedBranch of branches) {
    const categories = (selectedBranch.categorias ?? []).filter(
      (item) =>
        Number(item.cantTorneos) > 0 &&
        (!categoryId || categoryId === "all" || item.id === categoryId),
    );

    if (categoryId && categoryId !== "all" && categories.length === 0) {
      throw new Error(
        `Category ${categoryId} has no tournaments in branch ${selectedBranch.key}`,
      );
    }

    for (const category of categories) {
      onProgress(
        `Reading ${selectedSeason.descripcion} / ${selectedBranch.text} / ${category.nombre}`,
      );
      const groups = await client.getTournamentsByDivision({
        federationId: federation.id,
        seasonId: selectedSeason.id,
        branch: selectedBranch.key,
        categoryId: category.id,
      });

      for (const group of groups) {
        for (const division of group.divisiones ?? []) {
          for (const tournament of division.torneos ?? []) {
            tournaments.push({
              id: tournament.id,
              name: tournament.nombre,
              status: tournament.estado,
              startsAt: tournament.fechaInicio,
              seasonId: tournament.temporadaId,
              branch: tournament.rama,
              categoryId: tournament.categoriaId,
              categoryName: category.nombre,
              competition: tournament.competencia,
              division: {
                id: division.id,
                name: division.nombre,
              },
              federation: {
                id: group.federacionId,
                name: group.federacionNombre,
              },
            });
          }
        }
      }
    }
  }

  const uniqueTournaments = [
    ...new Map(tournaments.map((tournament) => [tournament.id, tournament])).values(),
  ].sort((left, right) =>
    `${left.branch}:${left.categoryId}:${left.division.name}:${left.name}`.localeCompare(
      `${right.branch}:${right.categoryId}:${right.division.name}:${right.name}`,
      "es",
    ),
  );
  const selectedTournaments = limit
    ? uniqueTournaments.slice(0, limit)
    : uniqueTournaments;

  if (includeDetails) {
    let completed = 0;
    await mapWithConcurrency(selectedTournaments, concurrency, async (tournament) => {
      tournament.detail = await client.getTournament(tournament.id);
      completed += 1;
      onProgress(
        `Downloaded details ${completed}/${selectedTournaments.length}: ${tournament.name}`,
      );
    });
  }

  return {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    source: {
      name: "AAHBA TournamentTracker",
      homepage: "https://tournamenttracker.buenosaireshockey.ar/",
      api: client.apiUrl,
    },
    filters: {
      seasonId: selectedSeason.id,
      season: selectedSeason.descripcion,
      federationId: federation.id,
      federationName: federation.nombre,
      branch: branch ?? "all",
      categoryId: categoryId ?? "all",
      includeDetails,
      limit: limit ?? null,
    },
    stats: {
      clubs: clubs.length,
      tournaments: selectedTournaments.length,
      ...getTournamentStats(selectedTournaments),
    },
    clubs,
    tournaments: selectedTournaments,
  };
}

export async function writeSnapshot(snapshot, outputPath) {
  const destination = resolve(outputPath);
  const temporary = `${destination}.${process.pid}.tmp`;
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(temporary, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  await rename(temporary, destination);
  return destination;
}
