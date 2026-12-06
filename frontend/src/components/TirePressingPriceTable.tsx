"use client";

import { useState } from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Box, Button, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { homeDesign } from "@/app/home-design";
import { QuoteRequestDialog } from "@/components/QuoteRequestDialog";
import { trackConversion } from "@/lib/conversion-analytics";

const sizes = [
  { size: "5.00-8" },
  { size: "6.00-9" },
  { size: "6.50-10" },
  { size: "7.00-12" },
  { size: "28×9-15", alias: "815-15 / 8.15-15" },
  { size: "Cỡ khác" },
];

export function TirePressingPriceTable() {
  const [quoteContext, setQuoteContext] = useState<string | null>(null);

  function requestQuote(size?: string) {
    const context = size ? `Ép vỏ đặc xe nâng – cỡ ${size}` : "Ép vỏ đặc xe nâng – báo giá theo số lượng";
    trackConversion("OPEN_QUOTE", { context });
    setQuoteContext(context);
  }

  return (
    <Box component="section" aria-labelledby="pressing-prices-title" sx={{
      my: { xs: 4, md: 6 }, borderRadius: 4, overflow: "hidden", bgcolor: "white",
      border: "1px solid", borderColor: homeDesign.colors.border, boxShadow: "0 16px 40px rgba(23,50,77,.08)",
    }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{
        justifyContent: "space-between", alignItems: { md: "center" }, px: { xs: 2.5, md: 5 }, py: { xs: 3, md: 4 },
        bgcolor: homeDesign.colors.ink, color: "white",
      }}>
        <Box>
          <Typography id="pressing-prices-title" component="h2" sx={{
            fontSize: { xs: "1.65rem", md: "2.35rem" }, fontWeight: 800, lineHeight: 1.15,
          }}>
            Bảng giá ép vỏ xe nâng đặc
          </Typography>
          <Typography sx={{ mt: 1.25, color: "#e2e8f0", maxWidth: 560 }}>
            Công ép tính theo cỡ và số lượng vỏ. Gửi ảnh bánh hoặc mâm để được xác nhận chi phí trước khi làm.
          </Typography>
        </Box>
        <Button variant="contained" endIcon={<ArrowForwardIcon />} onClick={() => requestQuote()}
          sx={{ alignSelf: { xs: "flex-start", md: "center" }, flexShrink: 0, minHeight: 44, bgcolor: "#fbbf24",
            color: "#172b40", fontWeight: 800, "&:hover": { bgcolor: "#fcd34d" } }}>
          Nhận giá cho nhiều vỏ
        </Button>
      </Stack>
      <TableContainer>
        <Table aria-labelledby="pressing-prices-title">
          <TableHead sx={{ bgcolor: "#f3f6fa" }}>
            <TableRow>
              <TableCell scope="col" sx={{ fontWeight: 800, pl: { xs: 2.5, md: 5 } }}>Cỡ vỏ đặc</TableCell>
              <TableCell scope="col" align="right" sx={{ fontWeight: 800, pr: { xs: 2.5, md: 5 } }}>Công ép mỗi vỏ</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sizes.map(({ size, alias }) => (
              <TableRow key={size} hover>
                <TableCell component="th" scope="row" sx={{ pl: { xs: 2.5, md: 5 }, color: homeDesign.colors.ink, fontWeight: 750 }}>
                  {size}
                  {alias && <Typography component="span" variant="caption" color="text.secondary" display="block">{alias}</Typography>}
                </TableCell>
                <TableCell align="right" sx={{ pr: { xs: 2.5, md: 5 } }}>
                  <Button onClick={() => requestQuote(size === "Cỡ khác" ? "khác" : size)}
                    aria-label={`Nhận báo giá ép vỏ ${size}`} sx={{ minHeight: 44, whiteSpace: "nowrap" }}>Nhận báo giá</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ px: { xs: 2.5, md: 5 }, py: 2.5, bgcolor: "#fffbeb", borderTop: "1px solid #fde68a" }}>
        <Typography fontWeight={800} sx={{ color: "#78350f" }}>Ép nhiều vỏ, giảm thêm tiền công</Typography>
        <Typography variant="body2" sx={{ mt: .5, color: "#613b1c" }}>
          Nếu có nhiều xe cần làm, hãy gửi tổng số vỏ và số lượng từng cỡ để nhận báo giá gộp.
        </Typography>
      </Box>
      {quoteContext && <QuoteRequestDialog open context={quoteContext} onClose={() => setQuoteContext(null)} />}
    </Box>
  );
}
