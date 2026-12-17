import type { Metadata } from 'next';
import DiagnosisForm from '../../components/DiagnosisForm';
import { PageHead } from '../../components/Blocks';

export const metadata: Metadata = { title: '무료 검진 신청' };

export default function Apply() {
  return (
    <>
      <PageHead title="무료 검진을 신청하세요." sub="자세히 적어 주실수록 1차 결과지가 정확해집니다. 5영업일 안에 보내 드립니다." />
      <section className="bg-mist pb-24">
        <div className="mx-auto max-w-[880px] px-5 sm:px-8">
          <div className="rounded-[28px] bg-paper p-6 sm:p-10"><DiagnosisForm /></div>
        </div>
      </section>
    </>
  );
}
