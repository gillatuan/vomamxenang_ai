import type { Metadata } from 'next';
import type { Product } from '../api-client';
import { siteUrl } from '../site-config';
export type TopicSlug = 'vo-xe-nang' | 'lop-dac-xe-nang' | 'mam-xe-nang';
export const topics = {
  'vo-xe-nang': {
    title: 'Vỏ xe nâng đặc và hơi | Chọn theo kích thước và báo giá', heading: 'Vỏ xe nâng', keyword: 'vỏ xe nâng',
    description: 'Tra kích thước vỏ xe nâng, so sánh lốp đặc và lốp hơi theo mặt nền. Xem từng sản phẩm và chuẩn bị thông số để hỏi giá thay vỏ.',
    intro: 'Bạn cần thay bánh trước hay bánh sau? Hãy đọc ký hiệu trên hông vỏ ở đúng vị trí cần thay vì hai cầu có thể dùng kích thước khác nhau. Chọn kích thước bên dưới để xem các mẫu cùng cỡ.',
    guidance: [
      'Vỏ đặc không cần bơm hơi, phù hợp khi xe thường xuyên đi qua khu vực có phoi kim loại hoặc vật sắc nhọn. Kiểm tra loại mâm và yêu cầu ép lắp trước khi đổi từ vỏ hơi.',
      'Vỏ hơi giúp giảm chấn khi xe đi trên nền gồ ghề. Cần kiểm tra áp suất theo hướng dẫn của nhà sản xuất và cân nhắc nguy cơ thủng lốp trên tuyến chạy.',
      'Khi so sánh báo giá, hãy hỏi rõ giá cho một vỏ hay cả cặp, chi phí ép lắp, vận chuyển và thuế. Gửi kèm số lượng, vị trí bánh và địa điểm thay.',
    ],
    faq: [ ['Ký hiệu 6.50-10 trên vỏ xe nâng nghĩa là gì?', 'Với cách ghi này, 6.50 là chiều rộng danh nghĩa của lốp và 10 là đường kính danh nghĩa của vành, tính bằng inch. Cần kiểm tra thêm bề rộng vành và tải trọng cho phép trước khi đặt.'], ['Vỏ xe nâng có những loại nào?', 'Danh mục hiện có vỏ đặc và vỏ hơi. Bạn có thể xem loại và kích thước trên từng sản phẩm, sau đó đối chiếu cấu hình xe trước khi lựa chọn.'], ['Giá vỏ xe nâng phụ thuộc vào thông tin nào?', 'Kích thước, thương hiệu, loại vỏ, tình trạng và phạm vi lắp đặt là các thông tin cần cung cấp khi hỏi giá. Sản phẩm chưa niêm yết giá cần được xác nhận báo giá riêng.'], ['Có thể chọn vỏ chỉ theo hãng xe không?', 'Tên hãng chưa đủ để kết luận tương thích. Cần kiểm tra thông số bánh, mâm và model xe thực tế.'] ],
  },
  'lop-dac-xe-nang': {
    title: 'Vỏ đặc xe nâng | Kích thước, sản phẩm và hướng dẫn chọn', heading: 'Vỏ đặc xe nâng', keyword: 'vỏ đặc xe nâng',
    description: 'Danh mục lốp đặc xe nâng theo size và thương hiệu thực tế. Đối chiếu mâm, vị trí bánh và điều kiện nền kho trước khi chọn vỏ.',
    intro: 'Lốp đặc là một nhánh trong danh mục vỏ xe nâng. Khi xem các lựa chọn dưới đây, hãy kiểm tra ký hiệu vỏ, loại mâm và yêu cầu của xe thay vì coi cùng kích thước là có thể thay thế trực tiếp.',
    guidance: ['Đọc size trên vỏ cũ và đối chiếu với thông tin sản phẩm.', 'Trao đổi cấu hình mâm và phương án tháo lắp trước khi đặt hàng.', 'Với yêu cầu nền sạch hoặc điều kiện làm việc đặc biệt, cần xác nhận đúng loại vỏ với đơn vị tư vấn.'],
    faq: [ ['Vỏ đặc cùng size có lắp được trên mọi xe không?', 'Không thể kết luận chỉ từ size. Cần kiểm tra mâm, cấu hình xe và thông tin kỹ thuật của sản phẩm.'], ['Khi nào nên thay vỏ đặc?', 'Cần kiểm tra thực tế và đối chiếu giới hạn sử dụng của nhà sản xuất. Không dùng một số giờ vận hành chung cho mọi loại vỏ và mọi điều kiện làm việc.'], ['Có thể xem sản phẩm cùng kích thước ở đâu?', 'Kích thước được hiển thị trên các sản phẩm trong danh mục. Trang chi tiết cũng có liên kết tới sản phẩm liên quan để bạn đối chiếu.'] ],
  },
  'mam-xe-nang': {
    title: 'Mâm xe nâng | Tra kích thước, số lỗ bu lông và hỏi giá', heading: 'Mâm xe nâng', keyword: 'mâm xe nâng',
    description: 'Chọn mâm xe nâng theo cỡ vỏ, số lỗ bu lông, đường kính lỗ tâm và vòng chia. Xem mẫu mâm và cách chụp ảnh để hỏi giá đúng cấu hình.',
    intro: 'Nếu vỏ cũ ghi 6.50-10 và mâm có 5 lỗ bu lông, bạn có thể dùng hai thông tin này để tìm mẫu ban đầu. Muốn biết mâm có vừa moay-ơ hay không, hãy đối chiếu thêm các thông số dưới đây.',
    guidance: [
      'Lỗ tâm là lỗ lớn ở giữa mâm. Đối chiếu đường kính lỗ này với phần định tâm của moay-ơ theo bản vẽ hoặc tài liệu của xe.',
      'Vòng chia bu lông (PCD) là đường kính đường tròn đi qua tâm các lỗ bắt bánh. Với mâm 5 lỗ, khoảng cách giữa hai lỗ bất kỳ không phải là PCD.',
      'Độ lệch mâm (ET) cho biết vị trí mặt bắt mâm so với đường giữa vành. Hai mâm cùng cỡ nhưng khác độ lệch có thể khiến bánh nằm sâu hơn hoặc nhô ra ngoài.',
    ],
    faq: [ ['Cần chụp ảnh gì khi hỏi giá mâm xe nâng?', 'Chụp chính diện để thấy đủ các lỗ bắt bánh, chụp gần ký hiệu dập trên vành và cỡ vỏ. Gửi thêm model xe, vị trí bánh trước hoặc sau, bánh đơn hay bánh đôi và số lượng cần mua.'], ['Mâm xe nâng cùng số lỗ có thay thế cho nhau được không?', 'Cùng số lỗ chưa đủ để xác nhận tương thích. Cần đối chiếu các kích thước và cấu hình lắp thực tế.'], ['Size mâm có thể dùng để suy ra đang có vỏ cùng size không?', 'Không. Danh mục mâm và vỏ là dữ liệu riêng; cần kiểm tra sản phẩm vỏ đang được cung cấp và xác nhận phương án lắp.'] ],
  },
} satisfies Record<TopicSlug, { title: string; heading: string; keyword: string; description: string; intro: string; guidance: string[]; faq: string[][] }>;
export function topicProducts(slug: TopicSlug, products: Product[]) {
  return products.filter(p => !p.seo?.robots?.includes('noindex') && p.status !== 'DRAFT' && (slug === 'vo-xe-nang' ? p.type === 'TIRE' : slug === 'lop-dac-xe-nang' ? p.type === 'TIRE' && p.tireType === 'SOLID' : p.type === 'RIM'));
}
export function topicMetadata(slug: TopicSlug, noindex = false): Metadata {
  const topic = topics[slug]; const url = `${siteUrl}/${slug}`;
  return { title: { absolute: topic.title }, description: topic.description, alternates: { canonical: url }, robots: { index: !noindex, follow: true }, openGraph: { type: 'website', title: topic.title, description: topic.description, url }, twitter: { card: 'summary', title: topic.title, description: topic.description } };
}
