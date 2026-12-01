import { ProductionSeed } from './types';

const id = 'service-forklift-tire-pressing';
const post = {
  id,
  slug: 'ep-vo-xe-nang',
  title: 'Dịch vụ ép vỏ xe nâng',
  excerpt: 'Tư vấn và ép vỏ xe nâng theo kích thước vỏ, mâm và tình trạng bánh thực tế. Gửi ảnh hoặc thông số để đối chiếu và báo giá.',
  content: `
<p>Dịch vụ phù hợp khi doanh nghiệp cần thay vỏ, ép lại bộ vỏ và mâm hoặc mang bánh đến xưởng. Trước khi báo giá, chúng tôi đối chiếu kích thước vỏ, cấu hình mâm và tình trạng bánh thực tế.</p>
<h2>Quy trình ép vỏ xe nâng</h2>
<ol>
  <li>Gửi kích thước, model xe hoặc ảnh bánh hiện tại.</li>
  <li>Đối chiếu loại vỏ, mâm và tình trạng bánh thực tế.</li>
  <li>Xác nhận phương án, số lượng và báo giá.</li>
  <li>Thực hiện ép sau khi khách xác nhận.</li>
</ol>
<h2>Thông tin nên gửi trước</h2>
<ul>
  <li>Kích thước ghi trên hông vỏ.</li>
  <li>Ảnh toàn bộ bánh và ảnh cận cảnh thông số trên hông vỏ.</li>
  <li>Ảnh mâm nếu cần đối chiếu.</li>
  <li>Hãng và model xe nâng, nếu biết.</li>
  <li>Số lượng bánh và khu vực cần thực hiện.</li>
</ul>`.trim(),
  tags: ['dịch vụ ép vỏ xe nâng'],
  status: 'PUBLISHED',
};

export const forkliftTirePressingPostSeed018: ProductionSeed = {
  key: '018-forklift-tire-pressing-post',
  name: 'Create editable forklift tire pressing service post',
  preview: { productsToCreate: 0 },
  async run(database) {
    await database.post.upsert({ where: { id }, update: {}, create: post });
  },
};
