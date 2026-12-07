// 메뉴 카드 컴포넌트

export default function MenuCard() {
  // 화면에 표시할 메뉴 이름 변수
  const name: string = "아메리카노";

  // 카드 디자인 JSX(Javascriot XML) 문법을 사용할수있는 tsx 확장자 일떄 사용할수있다
  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm">
      {/* 메뉴 그림 */}
      <div className="mb-4 rounded-xl bg-amber-100 p-8 text-center text-4xl">
        ☕
      </div>
      {/* 메뉴 이름은 {menu} 변수로 출력 */}
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="mt-2 text-stone-500">3,000원</p>
      {/* 장바구니 담기 버튼 */}
      <button className="mt-4 w-full rounded-xl bg-stone-900 p-3 font-semibold text-white hover:bg-stone-700">
        담기
      </button>
    </article>
  );
}
