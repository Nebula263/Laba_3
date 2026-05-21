class Category {
  constructor({ id, slug, title }) {
    this.id = id;
    this.slug = slug;
    this.title = title;
  }

  static fromRecord(record) {
    if (!record) return null;
    return new Category({
      id: record.id,
      slug: record.slug,
      title: record.title,
    });
  }
}

module.exports = { Category };
