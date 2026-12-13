import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import faqData from '../data/faq.json';

// 개별 FAQ 아이템 컴포넌트
interface FaqItemProps {
    item: { id: number; question: string; answer: string };
    isOpen: boolean;
    onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ item, isOpen, onClick }) => {
    return (
        <motion.article
            className="mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
        >
            <div
                className={`bg-white/60 backdrop-blur-md rounded-2xl transition-all duration-300 border ${isOpen ? 'shadow-lg border-blue-500/30' : 'hover:shadow-md hover:border-gray-200 border-white/50'
                    }`}
            >
                <button
                    onClick={onClick}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    className="w-full p-5 md:p-6 sm:p-7 flex items-start justify-between text-left focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-2xl group cursor-pointer"
                >
                    <div className="pr-4 flex-1">
                        <h3 className={`text-lg md:text-xl font-bold transition-colors duration-300 ${isOpen ? 'text-blue-600' : 'text-gray-900 group-hover:text-blue-500'
                            }`}>
                            {item.question}
                        </h3>
                    </div>
                    <motion.div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? 'bg-blue-100' : 'bg-gray-100 group-hover:bg-blue-50'
                            }`}
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] as any }}
                    >
                        <ChevronDown className={`w-5 h-5 ${isOpen ? 'text-blue-600' : 'text-gray-500'}`} />
                    </motion.div>
                </button>

                <AnimatePresence initial={false}>
                    {isOpen && (
                        <motion.div
                            id={`faq-answer-${item.id}`}
                            role="region"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] as any }}
                            className="overflow-hidden"
                        >
                            <div className="p-5 md:p-6 sm:p-7 pt-0 md:pt-0 sm:pt-0 text-gray-600 leading-relaxed text-base md:text-lg">
                                <div className="pt-4 border-t border-gray-100">
                                    {item.answer}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.article>
    );
};

export default function FAQSection() {
    const [openId, setOpenId] = useState<number | null>(1);

    const handleToggle = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section id="faq" className="py-[60px] md:py-[100px] lg:py-[120px] relative overflow-hidden bg-gradient-to-b from-[#fdfbfb] to-[#ebedee] min-h-screen">

                {/* 장식용 배경 요소들 */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/40 blur-[100px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-100/40 blur-[120px]" />
                </div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">

                    {/* 헤더 섹션 */}
                    <motion.div
                        className="text-center mb-[40px] md:mb-[50px] lg:mb-[60px]"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                    >
                        <h2 className="text-3xl md:text-5xl lg:text-[clamp(1.875rem,5vw,3rem)] font-bold tracking-tight text-gray-900 mb-6 leading-tight break-keep">
                            무엇이든 물어보세요
                        </h2>
                        <p className="text-sm md:text-lg text-gray-500 max-w-2xl mx-auto break-keep">
                            플러스오피스 서비스에 대해 궁금하신 점을 해결해 드립니다.<br className="hidden md:block" />
                            더 자세한 상담이 필요하시다면 언제든 문의해 주세요.
                        </p>
                    </motion.div>

                    {/* FAQ 리스트 섹션 */}
                    <div className="space-y-4">
                        {faqData.map((item) => (
                            <FaqItem
                                key={item.id}
                                item={item}
                                isOpen={openId === item.id}
                                onClick={() => handleToggle(item.id)}
                            />
                        ))}
                    </div>

                    {/* 추가 문의 유도 섹션 삭제 완료 (CTASection으로 이관) */}
                </div>
            </section>
    );
}
