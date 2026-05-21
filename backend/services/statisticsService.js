const {
  AggregateStatsDTO,
  CategoryStatsListDTO,
  PriceStatsListDTO,
} = require("../dto");

class StatisticsService {
  constructor({ statisticsRepository }) {
    this.statisticsRepository = statisticsRepository;
  }

  async getAggregateStats() {
    const raw = await this.statisticsRepository.getAggregateStats();
    return new AggregateStatsDTO(raw);
  }

  async getCategoryStats() {
    const raw = await this.statisticsRepository.getCategoryStats();
    return new CategoryStatsListDTO(raw);
  }

  async getPriceStats() {
    const raw = await this.statisticsRepository.getPriceStats();
    return new PriceStatsListDTO(raw);
  }
}

module.exports = { StatisticsService };
