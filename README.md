# vomamxenang_ai

Hệ thống website và vận hành kinh doanh **vỏ xe nâng, mâm xe nâng và dịch vụ ép/thay vỏ xe nâng**.

- Website: https://vomamxenang.com/
- Frontend: Next.js 14 / React / TypeScript / Material UI — `frontend/`
- Backend: NestJS / Prisma / PostgreSQL — `backend/`
- API: URI versioning dưới `/api/v1`

## Dành cho AI coding agents

Bắt đầu tại **[.ai/AI_START_HERE.md](.ai/AI_START_HERE.md)**. Tài liệu này có prompt khởi tạo để đưa cho AI khác, bối cảnh nghiệp vụ, kiến trúc, quy tắc làm việc và các cảnh báo production.

Các tài liệu nền tảng:
- [Project Context](.ai/PROJECT.md)
- [AI Engineering Operating Contract](.ai/AGENTS.md)
- [Architecture Guide](.ai/ARCHITECTURE.md)
- [Quality Baseline](.ai/QUALITY_BASELINE.md)
- [Engineering Rules](.ai/rules/)

## Development

Xem scripts và phiên bản runtime trong:
- `frontend/package.json`
- `backend/package.json`
- `.nvmrc`
- `.github/workflows/`

Không dùng tài liệu deploy cũ thay cho workflow hiện tại. Đặc biệt, production database/migration/deploy phải tuân thủ các release gates và cần human approval.

## Production release tracking

Theo dõi tình trạng release/migration tại [GitHub issue #159](https://github.com/gillatuan/vomamxenang_ai/issues/159). Issue là trạng thái vận hành có thể thay đổi; hãy đọc bản mới nhất trước khi thực hiện bất kỳ thao tác production nào.
