import Image from "next/image";

const assetBasePath = process.env.GITHUB_ACTIONS === "true" ? "/moneypiggy-safe-reward" : "";

const protections = [
  {
    title: "출금이 빠진 것 같을 때",
    description:
      "신청 계좌, 요청 시간, 처리 상태를 하나씩 확인해요. 돈이돼지 실수로 누락된 게 맞다면 빠진 금액과 1,000원을 같이 챙겨드려요.",
  },
  {
    title: "게임미션 보상이 안 보일 때",
    description:
      "참여 기록과 미션 조건을 기준으로 확인해요. 미션마다 기준이 다르니, 헷갈리는 부분은 저희가 같이 짚어볼게요.",
  },
  {
    title: "정상 지급인지 확인하고 싶을 때",
    description:
      "이미 처리된 건도 다시 볼 수 있어요. 필요한 경우 송금 확인증으로 결과를 더 분명하게 확인할 수 있습니다.",
  },
];

const cashSteps = [
  {
    title: "요청 내역을 먼저 봐요",
    description: "출금 신청 계좌, 요청 시간, 처리 상태를 시스템 기록과 맞춰봅니다.",
  },
  {
    title: "송금 기록까지 대조해요",
    description: "은행 송금 결과와 비교해서 정상 송금인지, 누락인지 확인합니다.",
  },
  {
    title: "결과를 안내하고 지급해요",
    description: "누락이 맞다면 빠진 금액은 계좌로, 1,000원 보상은 돈이돼지 머니로 드려요.",
  },
];

const reportLinks = [
  {
    label: "현금 출금 확인",
    href: "#cash",
  },
  {
    label: "게임미션 확인",
    href: "#mission",
  },
  {
    label: "카카오톡 문의",
    href: "https://pf.kakao.com/_eQeKn/113705760",
    external: true,
  },
];

const notes = [
  "현금 출금은 요청 정보와 실제 송금 기록을 기준으로 확인해요.",
  "정상 송금 건의 송금 확인증 발급에는 1,000원 수수료가 차감될 수 있어요.",
  "게임미션은 미션 조건, 참여 기록, 지급 정책을 함께 확인한 뒤 안내해요.",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#191f28]">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#edf0f3] bg-white/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-6">
          <a className="flex items-center gap-2.5" href="#top" aria-label="돈이돼지 안심 보상제 홈">
            <span className="grid size-9 place-items-center rounded-full bg-[#ffc83d] text-sm font-black text-[#3d2a00]">
              돈
            </span>
            <span className="text-[15px] font-extrabold">돈이돼지</span>
          </a>

          <div className="flex items-center gap-1 sm:gap-2">
            <a
              className="hidden rounded-full px-4 py-2 text-sm font-bold text-[#4e5968] transition hover:bg-[#f2f4f6] sm:inline-flex"
              href="#cash"
            >
              출금
            </a>
            <a
              className="hidden rounded-full px-4 py-2 text-sm font-bold text-[#4e5968] transition hover:bg-[#f2f4f6] sm:inline-flex"
              href="#mission"
            >
              게임미션
            </a>
            <a
              className="rounded-full bg-[#191f28] px-4 py-2 text-sm font-extrabold text-white transition hover:bg-[#333d4b]"
              href="https://pf.kakao.com/_eQeKn/113705760"
              target="_blank"
              rel="noreferrer"
            >
              문의하기
            </a>
          </div>
        </nav>
      </header>

      <section id="top" className="overflow-hidden bg-[#f9fafb] pt-16">
        <div className="mx-auto grid min-h-[calc(76svh-4rem)] w-full max-w-6xl items-center gap-8 px-5 pb-8 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="max-w-2xl">
            <p className="text-lg font-bold leading-8 text-[#4e5968]">보상이 잘 들어왔는지 걱정될 때</p>
            <h1 className="mt-4 text-[clamp(3.3rem,8vw,6.8rem)] font-black leading-[0.95] tracking-normal text-[#191f28]">
              돈이돼지
              <br />
              안심 보상제
            </h1>
            <p className="mt-7 max-w-xl text-xl font-semibold leading-9 text-[#4e5968] sm:text-2xl sm:leading-10">
              출금이나 게임미션 보상이 이상해 보이면 그냥 넘기지 마세요. 기록을 다시 확인하고,
              저희 실수가 맞다면 빠진 금액과 보상까지 챙겨드릴게요.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#report"
                className="inline-flex min-h-13 items-center justify-center rounded-full bg-[#3182f6] px-7 text-base font-extrabold text-white shadow-[0_16px_32px_rgba(49,130,246,0.22)] transition hover:bg-[#1b64da]"
              >
                확인 요청하기
              </a>
              <a
                href="#cash"
                className="inline-flex min-h-13 items-center justify-center rounded-full bg-white px-7 text-base font-extrabold text-[#333d4b] ring-1 ring-[#dfe3e8] transition hover:bg-[#f2f4f6]"
              >
                보상 기준 보기
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-4 top-4 z-10 hidden rounded-[8px] bg-white px-5 py-4 shadow-[0_18px_50px_rgba(25,31,40,0.12)] sm:block">
              <p className="text-sm font-extrabold text-[#6b7684]">누락 확인 시</p>
              <p className="mt-1 text-2xl font-black text-[#191f28]">빠진 금액 + 1,000원</p>
            </div>
            <Image
              src={`${assetBasePath}/safe-reward-hero.png`}
              alt="돈이돼지 안심 보상제를 표현한 스마트폰과 보상 이미지"
              width={1536}
              height={1024}
              className="w-full rounded-[8px] object-cover shadow-[0_28px_90px_rgba(25,31,40,0.14)]"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-base font-extrabold text-[#3182f6]">안전한 시스템에 안심을 더해요</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-[#191f28] sm:text-6xl">
              보상 문제는 혼자 확인하기 어렵잖아요.
            </h2>
            <p className="mt-6 text-xl font-semibold leading-9 text-[#4e5968]">
              그래서 돈이돼지는 기록을 다시 보고, 필요한 경우 결과까지 안내하는 안심 보상제를 운영해요.
              복잡한 말보다 중요한 건 하나예요. 문제가 있으면 저희가 같이 확인한다는 것.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {protections.map((item) => (
              <article key={item.title} className="rounded-[8px] bg-[#f9fafb] p-6 sm:p-7">
                <div className="mb-7 grid size-12 place-items-center rounded-full bg-white text-xl font-black text-[#3182f6] shadow-sm">
                  ✓
                </div>
                <h3 className="text-2xl font-black leading-tight text-[#191f28]">{item.title}</h3>
                <p className="mt-4 text-base font-semibold leading-7 text-[#4e5968]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cash" className="bg-[#f2f4f6] py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="text-base font-extrabold text-[#3182f6]">현금 출금 안심보상제</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-[#191f28] sm:text-6xl">
              출금 내역부터 송금 기록까지 다시 봅니다.
            </h2>
            <p className="mt-6 text-xl font-semibold leading-9 text-[#4e5968]">
              “혹시 출금이 안 된 건가?” 싶을 때 바로 확인 요청해 주세요. 정상 송금이면 확인증으로,
              누락이면 보상으로 분명하게 안내할게요.
            </p>
          </div>

          <div className="grid gap-3">
            {cashSteps.map((step, index) => (
              <article key={step.title} className="flex gap-5 rounded-[8px] bg-white p-6 shadow-sm">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#191f28] text-sm font-black text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-black text-[#191f28]">{step.title}</h3>
                  <p className="mt-2 text-base font-semibold leading-7 text-[#4e5968]">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-12 grid w-full max-w-6xl gap-4 px-5 sm:px-6 md:grid-cols-2">
          <article className="rounded-[8px] bg-white p-7 shadow-sm sm:p-8">
            <p className="text-sm font-extrabold text-[#3182f6]">누락이 맞다면</p>
            <h3 className="mt-3 text-3xl font-black leading-tight text-[#191f28]">빠진 금액 + 1,000원</h3>
            <p className="mt-4 text-base font-semibold leading-7 text-[#4e5968]">
              돈이돼지 실수로 송금이 빠진 게 확인되면, 빠진 금액은 신청 계좌로 보내고 1,000원은 돈이돼지 머니로 드려요.
            </p>
          </article>
          <article className="rounded-[8px] bg-white p-7 shadow-sm sm:p-8">
            <p className="text-sm font-extrabold text-[#6b7684]">정상 송금이었다면</p>
            <h3 className="mt-3 text-3xl font-black leading-tight text-[#191f28]">송금 확인증 발급</h3>
            <p className="mt-4 text-base font-semibold leading-7 text-[#4e5968]">
              이미 정상 송금된 건은 확인증으로 결과를 확인할 수 있어요. 이 경우 발급 수수료 1,000원이 차감될 수 있습니다.
            </p>
          </article>
        </div>
      </section>

      <section id="mission" className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-6xl items-start gap-12 px-5 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-base font-extrabold text-[#3182f6]">게임미션 안심보상제</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-[#191f28] sm:text-6xl">
              게임 보상도 기준에 맞춰 확인해요.
            </h2>
            <p className="mt-6 text-xl font-semibold leading-9 text-[#4e5968]">
              게임미션은 게임마다 완료 조건과 지급 시간이 달라요. 보상이 안 보이면 참여 기록,
              완료 조건, 지급 상태를 같이 확인한 뒤 안내해드릴게요.
            </p>
          </div>

          <div className="rounded-[8px] bg-[#f9fafb] p-7 sm:p-8">
            <h3 className="text-2xl font-black text-[#191f28]">이런 기준으로 봐요</h3>
            <ul className="mt-7 grid gap-5">
              {["미션 참여 계정과 기록", "게임별 완료 조건", "보상 지급 예정 또는 처리 상태"].map((item) => (
                <li key={item} className="flex items-center gap-4 text-lg font-extrabold text-[#333d4b]">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#3182f6] shadow-sm">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="report" className="bg-[#191f28] py-20 text-white sm:py-28">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-base font-extrabold text-[#8eb8ff]">어디로 문의하면 될까요?</p>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
              확인이 필요하면 바로 알려주세요.
            </h2>
            <p className="mt-6 text-xl font-semibold leading-9 text-[#d1d6db]">
              혼자 캡처 뒤지고 고민하지 않으셔도 돼요. 어떤 보상인지 선택하고,
              필요한 정보만 보내주시면 저희가 기록부터 확인할게요.
            </p>
          </div>

          <div className="grid gap-3">
            {reportLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className="flex min-h-16 items-center justify-between rounded-[8px] bg-white px-6 text-lg font-black text-[#191f28] transition hover:bg-[#f2f4f6]"
              >
                <span>{item.label}</span>
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
          <h2 className="text-3xl font-black text-[#191f28]">꼭 확인해 주세요</h2>
          <ul className="mt-7 grid gap-3">
            {notes.map((note) => (
              <li key={note} className="rounded-[8px] bg-[#f9fafb] p-5 text-base font-semibold leading-7 text-[#4e5968]">
                {note}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-[#edf0f3] bg-white px-5 py-10 sm:px-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-bold text-[#6b7684]">돈이돼지 안심 보상제</p>
          <a className="text-sm font-black text-[#333d4b] underline underline-offset-4" href="#top">
            맨 위로
          </a>
        </div>
      </footer>
    </main>
  );
}
