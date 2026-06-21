const assetBasePath = process.env.GITHUB_ACTIONS === "true" ? "/moneypiggy-safe-reward" : "";

const cashSteps = [
  {
    title: "출금 내역 접수",
    description:
      "유저님이 확인을 요청한 출금 건의 신청 계좌, 요청 일시, 처리 상태를 시스템 기록과 함께 확인합니다.",
  },
  {
    title: "송금 기록 대조",
    description:
      "누락 여부를 은행 송금 결과와 대조해 정상 송금, 확인증 발급, 누락 보상 여부를 구분합니다.",
  },
  {
    title: "결과 안내 및 지급",
    description:
      "누락이 확인되면 누락 금액은 신청 계좌로, 보상금 1,000원은 돈이돼지 머니로 지급합니다.",
  },
];

const rewardTypes = [
  {
    label: "현금 출금",
    title: "송금 누락이 확인되면 누락 금액과 1,000원 보상",
    body: "돈이돼지는 모든 출금 건을 시스템으로 관리합니다. 다만 재확인이 필요한 유저님을 위해 출금 결과를 검토하고, 필요 시 송금 확인증을 발급합니다.",
    points: ["출금 처리 기록 검토", "은행 송금 확인증 발급 가능", "당사 실수 확인 시 보상 지급"],
  },
  {
    label: "게임미션",
    title: "게임 참여 리워드도 안심하고 확인",
    body: "게임미션 참여 후 보상 지급 상태가 궁금할 때, 미션 조건과 참여 기록을 기준으로 보상 가능 여부를 확인합니다.",
    points: ["미션 조건 충족 여부 확인", "참여 기록 기준 검토", "카카오 채널 안내 연동"],
  },
];

const cashOutcomes = [
  {
    title: "돈이돼지 측 실수로 송금 누락",
    amount: "누락 금액 + 1,000원",
    description:
      "사유를 불문하고 누락 사실이 확인되면 누락 금액은 신청 계좌로, 보상금 1,000원은 돈이돼지 머니로 지급합니다.",
    tone: "bg-[#fff6d9] border-[#f5d77b]",
  },
  {
    title: "정상 송금 확인 및 확인증 발급",
    amount: "수수료 1,000원 차감",
    description:
      "이미 정상 송금이 완료된 건에 대해 은행 송금 확인증 발급이 필요한 경우, 유저님의 돈돼 머니에서 1,000원이 자동 차감됩니다.",
    tone: "bg-white border-[#eadfcd]",
  },
];

const notices = [
  "현금 출금 안심보상제는 출금 요청 정보와 실제 송금 기록을 기준으로 검토됩니다.",
  "송금 확인증 발급 수수료는 정상 송금 완료 건에 한해 적용됩니다.",
  "게임미션 보상 검토는 각 미션의 참여 조건, 완료 기준, 지급 정책을 함께 확인합니다.",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffaf0] text-[#20170f]">
      <header className="sticky top-0 z-30 border-b border-[#f1dfb5]/80 bg-[#fffaf0]/90 backdrop-blur">
        <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-6">
          <a className="flex items-center gap-2" href="#top" aria-label="돈이돼지 안심 보상제 홈">
            <span className="grid size-9 place-items-center rounded-full bg-[#ffc928] text-lg font-black text-[#5b3900]">
              돈
            </span>
            <span className="text-base font-extrabold tracking-normal">돈이돼지</span>
          </a>
          <div className="flex items-center gap-2">
            <a
              className="hidden rounded-full px-4 py-2 text-sm font-bold text-[#6b4b16] transition hover:bg-[#fff0bf] sm:inline-flex"
              href="#cash"
            >
              현금 출금
            </a>
            <a
              className="hidden rounded-full px-4 py-2 text-sm font-bold text-[#6b4b16] transition hover:bg-[#fff0bf] sm:inline-flex"
              href="#mission"
            >
              게임미션
            </a>
            <a
              className="rounded-full bg-[#20170f] px-4 py-2 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#4a341d]"
              href="https://pf.kakao.com/_eQeKn/113705760"
              target="_blank"
              rel="noreferrer"
            >
              문의하기
            </a>
          </div>
        </nav>
      </header>

      <section id="top" className="border-b border-[#f3e3bf] bg-[#fffaf0]">
        <div className="mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-6xl items-center gap-8 px-5 py-10 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:py-14">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex rounded-full border border-[#f2d77f] bg-white px-4 py-2 text-sm font-extrabold text-[#7a5307]">
              출금부터 게임미션까지, 확인이 필요할 때
            </p>
            <h1 className="text-[clamp(2.7rem,7vw,5.9rem)] font-black leading-[0.98] tracking-normal text-[#20170f]">
              돈이돼지
              <br />
              안심 보상제
            </h1>
            <p className="mt-6 max-w-xl text-lg font-semibold leading-8 text-[#6a5744] sm:text-xl sm:leading-9">
              보상이 제대로 지급됐는지 궁금한 순간, 돈이돼지가 기록을 확인하고 결과를 안내합니다.
              당사 실수로 누락이 확인되면 사과의 마음을 담아 보상까지 지급합니다.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#cash"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#ffc928] px-6 text-base font-black text-[#342200] shadow-[0_12px_24px_rgba(227,162,0,0.22)] transition hover:bg-[#ffbb0f]"
              >
                현금 출금 보상 보기
              </a>
              <a
                href="#mission"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#dcc799] bg-white px-6 text-base font-black text-[#342200] transition hover:bg-[#fff2c4]"
              >
                게임미션 보상 보기
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-4 top-10 hidden rounded-lg bg-white px-5 py-4 shadow-[0_18px_45px_rgba(107,75,22,0.13)] sm:block">
              <p className="text-sm font-extrabold text-[#7a5307]">누락 확인 시</p>
              <p className="mt-1 text-2xl font-black">+ 1,000원</p>
            </div>
            <img
              src={`${assetBasePath}/safe-reward-hero.png`}
              alt="돈이돼지 안심 보상제를 표현한 스마트폰, 방패, 돼지 저금통 이미지"
              width={1536}
              height={1024}
              className="w-full rounded-lg object-cover shadow-[0_24px_70px_rgba(92,61,12,0.18)]"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-black text-[#b17600]">두 가지 안심 보상</p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">
              보상 확인이 필요한 상황을 나누어 더 정확하게 봅니다.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {rewardTypes.map((item) => (
              <article key={item.label} className="rounded-lg border border-[#eadfcd] bg-[#fffdf7] p-6 sm:p-8">
                <span className="inline-flex rounded-full bg-[#ffecaa] px-3 py-1 text-sm font-black text-[#7a5307]">
                  {item.label}
                </span>
                <h3 className="mt-5 text-2xl font-black leading-tight">{item.title}</h3>
                <p className="mt-4 text-base font-medium leading-7 text-[#6a5744]">{item.body}</p>
                <ul className="mt-6 grid gap-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm font-extrabold text-[#4a392b]">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#ffc928] text-xs text-[#4a3000]">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cash" className="bg-[#fff4d2] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-black text-[#9b6500]">현금 출금 안심보상제</p>
              <h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">
                송금 누락 여부를 기록으로 확인합니다.
              </h2>
              <p className="mt-5 text-lg font-semibold leading-8 text-[#6a5744]">
                돈이돼지는 모든 출금 건을 누락 없이 시스템적으로 관리합니다. 그래도 확인이
                필요한 유저님을 위해 안심보상제를 운영하며, 요청 시 송금 확인증을 발급할 수 있습니다.
              </p>
            </div>
            <div className="grid gap-4">
              {cashSteps.map((step, index) => (
                <article key={step.title} className="flex gap-4 rounded-lg bg-white p-5 shadow-sm">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#20170f] text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-black">{step.title}</h3>
                    <p className="mt-2 text-sm font-medium leading-6 text-[#6a5744]">{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {cashOutcomes.map((outcome) => (
              <article key={outcome.title} className={`rounded-lg border p-6 sm:p-8 ${outcome.tone}`}>
                <h3 className="text-xl font-black">{outcome.title}</h3>
                <p className="mt-4 text-3xl font-black text-[#8a5900] sm:text-4xl">{outcome.amount}</p>
                <p className="mt-4 text-base font-semibold leading-7 text-[#5f4d3b]">{outcome.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="mission" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 sm:px-6 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-sm font-black text-[#b17600]">게임미션 안심보상제</p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">
              미션 보상도 참여 기록을 기준으로 확인합니다.
            </h2>
            <p className="mt-5 text-lg font-semibold leading-8 text-[#6a5744]">
              게임미션 완료 후 리워드 지급 여부가 궁금하다면 안내 페이지에서 조건과 접수 방법을 확인할 수 있습니다.
              미션별 조건이 다르기 때문에 참여 기록과 완료 기준을 함께 검토합니다.
            </p>
            <a
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#ffc928] px-6 text-base font-black text-[#342200] shadow-[0_12px_24px_rgba(227,162,0,0.18)] transition hover:bg-[#ffbb0f]"
              href="https://pf.kakao.com/_eQeKn/113705760"
              target="_blank"
              rel="noreferrer"
            >
              게임미션 안내 확인하기
            </a>
          </div>
          <div className="rounded-lg border border-[#eadfcd] bg-[#fffdf7] p-6 sm:p-8">
            <p className="text-sm font-black text-[#9b6500]">확인 기준</p>
            <ul className="mt-5 grid gap-4">
              {["미션 참여 계정과 기록", "완료 조건 충족 여부", "보상 지급 예정 또는 처리 상태"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-base font-extrabold">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#ffecaa] text-[#7a5307]">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#20170f] py-16 text-white sm:py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 sm:px-6 lg:grid-cols-[0.8fr_1fr]">
          <div>
            <p className="text-sm font-black text-[#ffc928]">꼭 확인해 주세요</p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">
              정확한 검토를 위해 기준이 필요합니다.
            </h2>
          </div>
          <ul className="grid gap-3">
            {notices.map((notice) => (
              <li key={notice} className="rounded-lg border border-white/10 bg-white/[0.08] p-5 text-base font-semibold leading-7 text-[#fff2d0]">
                {notice}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="bg-[#fffaf0] px-5 py-10 sm:px-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 border-t border-[#eadfcd] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-bold text-[#6a5744]">돈이돼지 안심 보상제</p>
          <a className="text-sm font-black text-[#4a3000] underline underline-offset-4" href="#top">
            맨 위로
          </a>
        </div>
      </footer>
    </main>
  );
}
