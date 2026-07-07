"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Scale, FileText, ChevronRight, Lock, AlertCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { cn } from "@/lib/utils";

interface TermSection {
  id: string;
  icon: typeof ShieldCheck;
  title: string;
  points: string[];
}

const termsData: TermSection[] = [
  {
    id: "license",
    icon: ShieldCheck,
    title: "1. Bản Quyền & Giấy Phép Sử Dụng",
    points: [
      "Tất cả mã nguồn, giao diện NUI và tài nguyên số do GT Studio cung cấp đều thuộc quyền sở hữu trí tuệ của GT Studio.",
      "Khách hàng chỉ được cấp quyền sử dụng sản phẩm trên phạm vi server đã đăng ký (hoặc tài khoản Cfx.re sở hữu).",
      "Nghiêm cấm mọi hành vi sao chép, phân phối, bán lại (resell), chia sẻ (leak) hoặc chia sẻ tài nguyên cho bên thứ ba dưới bất kỳ hình thức nào.",
    ],
  },
  {
    id: "modification",
    icon: Scale,
    title: "2. Quyền Chỉnh Sửa Code",
    points: [
      "Khách hàng được toàn quyền cấu hình file config.lua và chỉnh sửa các phần code mở (nếu mua gói open source) để phù hợp với định hướng server.",
      "Đối với phần code được bảo vệ bằng Cfx Escrow, nghiêm cấm các hành vi giải mã (decrypt), can thiệp hệ thống bảo mật hoặc cố ý khai thác kẽ hở.",
      "Không được phép xóa thông tin tác giả, nhãn hiệu hoặc ký hiệu bản quyền (nếu có) được nhúng trong mã nguồn gốc.",
    ],
  },
  {
    id: "warranty",
    icon: FileText,
    title: "3. Hỗ Trợ Kỹ Thuật & Bảo Hành",
    points: [
      "Hỗ trợ cài đặt hoàn chỉnh lần đầu qua hệ thống Ticket Discord.",
      "Bảo hành 30 ngày đối với toàn bộ lỗi phát sinh từ mã nguồn gốc do GT Studio cung cấp.",
      "GT Studio từ chối bảo hành đối với các lỗi do khách hàng tự ý thay đổi cấu trúc code lõi (core logic) dẫn đến xung đột hoặc hỏng hóc hệ thống.",
    ],
  },
  {
    id: "refund",
    icon: Lock,
    title: "4. Chính Sách Bàn Giao & Hoàn Tiền",
    points: [
      "Sản phẩm sẽ được bàn giao tự động hoặc thủ công qua Cfx Asset Escrow / Discord Ticket trong vòng tối đa 24 giờ sau khi thanh toán thành công.",
      "Do tính chất sản phẩm là tài sản kỹ thuật số tải xuống trực tiếp, chúng tôi không hỗ trợ chính sách hoàn tiền sau khi sản phẩm đã được cấp quyền sử dụng.",
      "Trường hợp xảy ra lỗi kỹ thuật nghiêm trọng không thể khắc phục được từ phía GT Studio trong vòng 7 ngày, khách hàng sẽ được hoàn 100% chi phí.",
    ],
  },
];

export default function Terms() {
  const [activeSection, setActiveSection] = useState<string>("license");

  const currentTerm = termsData.find((t) => t.id === activeSection) || termsData[0];
  const ActiveIcon = currentTerm.icon;

  return (
    <section id="terms" className="relative px-4 py-20 md:py-28 border-t border-white/5">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="dot-grid absolute inset-0 opacity-[0.15]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          title="Thỏa Thuận Sử Dụng"
          subtitle="Quy chế và quyền lợi giữa khách hàng và GT Studio nhằm bảo vệ quyền sở hữu trí tuệ và đảm bảo chất lượng dịch vụ."
        />

        <div className="grid gap-6 md:grid-cols-12">
          {/* Left Navigation Tabs */}
          <div className="space-y-2 md:col-span-4">
            {termsData.map((term) => {
              const Icon = term.icon;
              return (
                <button
                  key={term.id}
                  onClick={() => setActiveSection(term.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg border p-4 text-left font-mono text-xs transition-all duration-200",
                    activeSection === term.id
                      ? "border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan"
                      : "border-white/5 bg-bg-card/40 text-text-secondary hover:border-white/10 hover:bg-bg-card/70 hover:text-text-primary"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    <span>{term.title.substring(3)}</span>
                  </div>
                  <ChevronRight className={cn("h-4 w-4 transition-transform", activeSection === term.id ? "rotate-90 text-neon-cyan" : "text-text-muted")} />
                </button>
              );
            })}
          </div>

          {/* Right Detailed Panel */}
          <div className="md:col-span-8">
            <div className="tech-corners gradient-border-tech min-h-[260px] rounded-lg bg-bg-card/45 p-6 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded bg-neon-cyan/10 p-2">
                      <ActiveIcon className="h-5 w-5 text-neon-cyan" />
                    </div>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-text-primary">
                      {currentTerm.title}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {currentTerm.points.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="mt-1.5 flex h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neon-cyan" />
                        <p className="text-sm leading-relaxed text-text-secondary">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tech warning message */}
                  <div className="flex items-center gap-2 rounded border border-amber-500/10 bg-amber-500/5 px-4 py-3 font-mono text-[10px] text-amber-400">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span>Vi phạm bất cứ điều khoản nào sẽ dẫn đến việc thu hồi giấy phép sử dụng mà không báo trước.</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
