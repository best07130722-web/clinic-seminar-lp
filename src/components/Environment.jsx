import { Check } from 'lucide-react';

const checks = [
  '医療競争の激化で集患が難しくなっている',
  '開業コスト・人件費・広告費の口頭',
  '患者の情報収集方法の変化（Web・SNS）',
  '働き方改革・医師のキャリアの多様化',
  '成功するには「戦略」と「準備」が必須に',
];

export default function Environment() {
  return (
    <section className="section white">
      <div className="container twoColumn">
        <div>
          <h2 className="blueTitle">開業の環境は、<br />以前と大きく変わっています。</h2>
          <p className="bodyText">医療機関の増加や患者ニーズの変化により、「開業すれば自然に患者が集まる時代」は終わりつつあります。<br />また、患者行動の変化など、医療を取り巻く環境も大きく変化しています。</p>
          <p className="bodyText strongSpace">正しい情報を知らないまま判断してしまうと、後悔につながるリスクが高まります。</p>
        </div>
        <div className="checkBox">
          {checks.map((item) => (
            <div className="checkItem" key={item}><span><Check size={18} /></span><p>{item}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
