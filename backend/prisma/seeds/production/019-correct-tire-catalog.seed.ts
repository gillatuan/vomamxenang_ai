import { ProductionSeed } from './types';

const serviceLink = '<a href="/services/ep-vo-xe-nang">dịch vụ ép vỏ xe nâng</a>';
const rows = [
  {
    sku: 'PHOENIX-SOLID-28X9-15-2026', brand: 'PHOENIX', size: '28×9-15', tireType: 'SOLID', condition: 'NEW',
    name: 'Vỏ đặc xe nâng PHOENIX 28×9-15 (815-15) mới 100% – Thái Lan',
    summary: 'Vỏ đặc PHOENIX 28×9-15 (815-15), mới 100%, xuất xứ Thái Lan. Báo giá 4.150.000₫/cái cho 3 cái.',
    content: [
      ['Thông tin vỏ đặc PHOENIX 28×9-15', 'Đây là vỏ đặc mới 100%, xuất xứ Thái Lan. Cỡ 28×9-15 còn được gọi là 815-15 hoặc 8.15-15. Trong cách ghi 28×9-15, 15 là đường kính mâm danh nghĩa, tính bằng inch.'],
      ['Xe nào có thể dùng cỡ này?', 'Cỡ này thường gặp ở bánh trước một số xe nâng khoảng 3 tấn, như Toyota và Komatsu, kể cả một số mẫu Komatsu điện. Hãy đối chiếu model, ký hiệu trên vỏ và cấu hình mâm trước khi đặt hoặc ép lắp.'],
      ['Đơn giá và bảo hành', 'Báo giá ghi 4.150.000₫/cái cho 3 cái, tổng 12.450.000₫. Nguồn báo giá ghi bảo hành 3 tháng hoặc 30% gai và khuyến nghị cho nhu cầu làm việc khoảng 6–8 giờ. Liên hệ để xác nhận điều kiện bảo hành, VAT và giá cho số lượng thực tế.'],
    ],
    highlights: ['Vỏ đặc mới 100%, xuất xứ Thái Lan', 'Ký hiệu 28×9-15, 815-15 và 8.15-15', 'Bảo hành theo báo giá: 3 tháng hoặc 30% gai'],
    labels: [
      { label: 'Kích thước', value: '28×9-15 (815-15 / 8.15-15)' },
      { label: 'Bảo hành tham khảo', value: '3 tháng hoặc 30% gai theo báo giá, xác nhận điều kiện khi mua' },
      { label: 'Thời gian làm việc tham khảo', value: 'Khoảng 6–8 giờ theo báo giá' },
    ],
    keywords: ['vỏ đặc PHOENIX 28x9-15', 'lốp xe nâng 815-15', 'vỏ xe nâng 8.15-15'],
  },
  {
    sku: 'SEED-DEESTONE-700-12', brand: 'DEESTONE', size: '7.00-12', tireType: 'PNEUMATIC', condition: 'USED',
    name: 'Lốp hơi xe nâng Deestone 7.00-12 đã qua sử dụng',
    summary: 'Lốp hơi Deestone 7.00-12 đã qua sử dụng. Kiểm tra hông lốp, mép tanh, độ mòn gai và khả năng giữ áp trước khi chọn.',
    content: [['Kiểm tra lốp hơi cũ trước khi mua', 'Với Deestone 7.00-12 đã qua sử dụng, hãy yêu cầu ảnh từng chiếc, kiểm tra vết vá, nứt hông, mép tanh và độ mòn của mặt lăn. Đối chiếu mâm và khả năng giữ áp trước khi chốt phương án lắp.']],
    highlights: ['Lốp hơi đã qua sử dụng', 'Đánh giá từng chiếc trước khi mua'],
    labels: [{ label: 'Tình trạng', value: 'Đã qua sử dụng' }],
    keywords: ['lốp hơi Deestone 7.00-12 cũ', 'lốp hơi xe nâng 7.00-12'],
  },
  {
    sku: 'SEED-DUNLOP-700-12', brand: 'DUNLOP', size: '7.00-12', tireType: 'PNEUMATIC', condition: 'NEW_100',
    name: 'Lốp hơi xe nâng Dunlop 7.00-12 mới',
    summary: 'Lốp hơi Dunlop 7.00-12 mới. Đối chiếu kích thước trên hông lốp, thông số xe và cấu hình mâm trước khi lắp.',
    content: [['Chọn lốp hơi Dunlop 7.00-12 để thay mới', 'Đọc ký hiệu trên hông lốp hiện tại và xác nhận model xe, vị trí bánh cùng thông số mâm. Kiểm tra bộ mâm trước khi lắp và dùng áp suất theo hướng dẫn của nhà sản xuất cho đúng cấu hình.']],
    highlights: ['Lốp hơi Dunlop mới', 'Cỡ 7.00-12'],
    labels: [{ label: 'Tình trạng', value: 'Mới' }],
    keywords: ['lốp hơi Dunlop 7.00-12 mới', 'lốp xe nâng 7.00-12'],
  },
  {
    sku: 'SEED-CASUMINA-600-9', brand: 'CASUMINA', size: '6.00-9', tireType: 'PNEUMATIC', condition: 'NEW',
    name: 'Lốp hơi xe nâng Casumina 6.00-9 mới',
    summary: 'Lốp hơi Casumina 6.00-9 mới. Kiểm tra cấu hình mâm, van và ký hiệu trên hông lốp để chọn đúng bộ thay thế.',
    content: [['Đối chiếu cụm bánh trước khi thay', 'Casumina 6.00-9 trong danh mục là lốp hơi. Gửi ảnh hông lốp hiện tại và mâm để đối chiếu kiểu lắp, cấu hình van và kích thước. Sau khi lắp, kiểm tra khả năng giữ áp theo hướng dẫn cho cấu hình xe.']],
    highlights: ['Lốp hơi Casumina mới', 'Cỡ 6.00-9'],
    labels: [{ label: 'Cấu hình sản phẩm', value: 'Lốp hơi' }],
    keywords: ['lốp hơi Casumina 6.00-9 mới', 'lốp hơi xe nâng 6.00-9'],
  },
  {
    sku: 'SEED-BRIDGESTONE-700-12', brand: 'BRIDGESTONE', size: '7.00-12', tireType: 'SOLID', condition: 'USED',
    name: 'Vỏ đặc xe nâng Bridgestone 7.00-12 đã qua sử dụng',
    summary: 'Vỏ đặc Bridgestone 7.00-12 đã qua sử dụng. Kiểm tra mặt lăn, hông vỏ và cấu hình mâm của từng chiếc trước khi lắp.',
    content: [['Kiểm tra vỏ đặc Bridgestone 7.00-12 cũ', 'Hãy xem ảnh mặt lăn và hai bên hông để đánh giá độ mòn, vết nứt và dấu hiệu bong tách. Đối chiếu kích thước, kiểu mâm và bề mặt lắp trước khi chốt vỏ để ép.']],
    highlights: ['Vỏ đặc đã qua sử dụng', 'Cỡ 7.00-12', 'Đối chiếu mâm trước khi ép'],
    labels: [{ label: 'Cấu hình sản phẩm', value: 'Vỏ đặc' }, { label: 'Tình trạng', value: 'Đã qua sử dụng' }],
    keywords: ['vỏ đặc Bridgestone 7.00-12 cũ', 'vỏ đặc xe nâng 7.00-12'],
  },
];

type CatalogRecord = {
  id: string; slug: string | null; name: string; sellingPrice: number | null; tags: string[];
  seo: Record<string, unknown> | null; specifications: Array<{ label: string; value: string }> | null;
};

export const correctTireCatalogSeed019: ProductionSeed = {
  key: '019-correct-tire-catalog',
  name: 'Update PHOENIX 28×9-15 quote and align four tire listings with their catalog facts',
  preview: { productsToCreate: 0 },
  async run(database) {
    const product = database.product as typeof database.product & {
      findFirst(args: unknown): Promise<CatalogRecord | null>;
    };
    for (const row of rows) {
      const where = { sku: row.sku, brand: row.brand, size: row.size, tireType: row.tireType, condition: row.condition };
      const current = await product.findFirst({ where });
      if (!current?.slug) throw new Error('Missing product or changed catalog facts: ' + row.sku);
      const phoenix = row.sku === 'PHOENIX-SOLID-28X9-15-2026';
      const specifications = (Array.isArray(current.specifications) ? current.specifications : [])
        .filter(spec => !row.labels.some(label => label.label === spec.label)
          && (row.sku !== 'SEED-CASUMINA-600-9' && row.sku !== 'SEED-BRIDGESTONE-700-12'
            || spec.label !== 'Kiểu mâm cần đối chiếu'));
      const tags = current.tags.filter(tag =>
        (row.tireType === 'SOLID' ? tag !== 'lốp hơi' : tag !== 'lốp đặc')
        && (!phoenix || !['VAT_EXCLUDED_INVOICE_AVAILABLE', 'giá niêm yết cần xác nhận VAT'].includes(tag)));
      const result = await product.updateMany({
        where: { ...where, id: current.id, name: current.name, slug: current.slug, sellingPrice: current.sellingPrice },
        data: {
          name: row.name,
          shortDescription: row.summary,
          description: row.content.map(([title, paragraph]) => `<h2>${title}</h2><p>${paragraph}</p>`).join('\n')
            + `\n<p>Gửi ảnh hông vỏ và mâm để đối chiếu trước khi sử dụng ${serviceLink}.</p>`,
          highlights: row.highlights,
          specifications: [...specifications, ...row.labels],
          tags: [...new Set([...tags, row.tireType === 'SOLID' ? 'lốp đặc' : 'lốp hơi', ...(phoenix ? ['PRICE_REFERENCE_2026'] : [])])],
          seo: {
            ...current.seo, title: row.name, description: row.summary,
            primaryKeyword: row.keywords[0], keywords: row.keywords, secondaryKeywords: row.keywords.slice(1),
            canonicalPath: '/products/' + current.slug,
            openGraph: { type: 'product', title: row.name, description: row.summary },
            twitter: { card: 'summary_large_image', title: row.name, description: row.summary },
          },
          ...(phoenix ? { sellingPrice: 4150000, priceMin: null, priceMax: null } : {}),
        },
      });
      if ((result as { count?: number }).count !== 1) throw new Error('Product changed during update: ' + row.sku);
    }
  },
};
