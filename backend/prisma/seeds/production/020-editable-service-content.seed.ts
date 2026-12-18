import { ProductionSeed } from './types';

const rates = [
  ['5.00-8', '75.000', '150.000'],
  ['6.00-9', '75.000', '150.000'],
  ['6.50-10', '100.000', '200.000'],
  ['7.00-12', '120.000', '240.000'],
  ['28×9-15 (815-15 / 8.15-15)', '150.000', '300.000'],
];
const priceTable = `<h2>Bảng giá ép vỏ xe nâng đặc</h2>
<p>Giá tính trên mỗi vỏ. Một chiều là ép ra hoặc ép vào. Hai chiều gồm cả ép ra và ép vào.</p>
<table><thead><tr><th scope="col">Cỡ vỏ đặc</th><th scope="col">Một chiều</th><th scope="col">Hai chiều</th></tr></thead>
<tbody>${rates.map(([size, one, both]) => `<tr><th scope="row">${size}</th><td>${one} ₫</td><td>${both} ₫</td></tr>`).join('')}</tbody></table>
<blockquote><p><strong>Ép nhiều vỏ, giảm thêm tiền công.</strong> Gộp nhiều vỏ trong cùng một đợt để được giảm thêm tiền công.</p></blockquote>`;

const pages = [
  {
    id: 'service-forklift-tire-replacement',
    slug: 'thay-vo-xe-nang',
    title: 'Dịch vụ thay vỏ xe nâng',
    excerpt: 'Tư vấn thay vỏ xe nâng theo kích thước, loại vỏ, tải và môi trường vận hành.',
    content: `<p>Loại vỏ phù hợp phụ thuộc vào kích thước, mặt bằng, tải và cách vận hành. Gửi ảnh bánh hiện tại để được đối chiếu trước khi quyết định.</p>
<h2>Đối chiếu kích thước</h2><p>Kiểm tra thông số trên vỏ và bánh hiện tại trước khi chọn sản phẩm.</p>
<h2>Chọn loại vỏ</h2><p>So sánh vỏ đặc, vỏ hơi hoặc vỏ không để lại vệt theo nhu cầu vận hành thực tế.</p>
<h2>Xác nhận hàng và giá</h2><p>Kiểm tra sản phẩm phù hợp và xác nhận giá trước khi thay.</p>
<h2>Thay hoặc ép vỏ</h2><p>Thực hiện theo phương án đã được khách hàng xác nhận.</p>`,
  },
  {
    id: 'service-forklift-overview',
    slug: 'dich-vu-vo-mam-xe-nang',
    title: 'Dịch vụ vỏ và mâm xe nâng',
    excerpt: 'Giải pháp ép và thay vỏ xe nâng phù hợp từng nhu cầu.',
    content: `<p>Gửi kích thước, model xe hoặc ảnh bánh hiện tại để chúng tôi đối chiếu. Khả năng lắp phù hợp được xác nhận sau khi kiểm tra thực tế.</p>
<h2>Quy trình tư vấn</h2><ol><li>Gửi kích thước hoặc ảnh bánh hiện tại.</li><li>Đối chiếu vỏ, mâm và nhu cầu vận hành.</li><li>Xác nhận phương án và chi phí.</li><li>Tiến hành dịch vụ sau khi thống nhất.</li></ol>`,
  },
];

export const editableServiceContentSeed020: ProductionSeed = {
  key: '020-editable-service-content',
  name: 'Move service information and pressing rates into editable posts',
  preview: { productsToCreate: 0 },
  async run(database) {
    const posts = database.post as typeof database.post & {
      findUnique(args: unknown): Promise<{ content: string } | null>;
      updateMany(args: unknown): Promise<{ count: number }>;
    };
    const id = 'service-forklift-tire-pressing';
    const current = await posts.findUnique({ where: { id }, select: { content: true } });
    if (!current) throw new Error('Required pressing service post is missing.');
    if (!current.content.includes('Bảng giá ép vỏ xe nâng đặc')) {
      const result = await posts.updateMany({
        where: { id, content: current.content },
        data: { content: priceTable + '\n' + current.content },
      });
      if (result.count !== 1) throw new Error('Pressing service changed during seed.');
    }
    for (const page of pages) {
      await posts.upsert({ where: { id: page.id }, update: {}, create: { ...page, status: 'PUBLISHED' } });
    }
  },
};
