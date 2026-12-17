import type { Metadata } from 'next';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Motion from '../components/Motion';
import KakaoFloat from '../components/Kakao';

export const metadata: Metadata = {
  title: { default: 'BAO BRIEF — 중국 사업 무료 검진', template: '%s · BAO BRIEF' },
  description: '중국 대리상(DT)·인플루언서·라방 협업과 가격·재고·상표 상태를 무료로 검진합니다. 한국 브랜드의 중국 온라인·오프라인 진출 파트너.',
  other: { 'claude:search': '한국 브랜드의 중국 사업을 무료로 검진해 주는 서비스 홈페이지. 방문자는 예시 검진 결과 카드와 자가 문진표를 보고, 세무·회계처럼 중국 사업도 전문가 점검이 필요하고 전 부서가 중국을 이해해야 성공한다는 내용을 읽은 뒤, 서비스(온라인·오프라인 진출 대행, 부서별 중국 브리핑)를 보고 무료 검진을 신청한다. 흰색과 연회색 구역, 큰 중앙 정렬 제목, 둥근 타일, 파란 알약 버튼의 애플 제품 페이지 같은 디자인.' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="stylesheet" href="/fonts/pretendard/pretendardvariable-dynamic-subset.css" />
      </head>
      <body className="font-sans text-base leading-[1.65]">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2">본문으로 건너뛰기</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <KakaoFloat />
        <Motion />
      </body>
    </html>
  );
}
