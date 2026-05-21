function createStatisticsController({ statisticsService }) {
  async function getStatistics(req, res, next) {
    try {
      const dto = await statisticsService.getAggregateStats();
      res.json(dto.toJSON());
    } catch (e) {
      next(e);
    }
  }

  async function getCategoryStats(req, res, next) {
    try {
      const dto = await statisticsService.getCategoryStats();
      res.json(dto.toJSON());
    } catch (e) {
      next(e);
    }
  }

  async function getPriceStats(req, res, next) {
    try {
      const dto = await statisticsService.getPriceStats();
      res.json(dto.toJSON());
    } catch (e) {
      next(e);
    }
  }

  return { getStatistics, getCategoryStats, getPriceStats };
}

module.exports = { createStatisticsController };
