const cases = [
  { tag: '内科クリニック', name: 'A先生（40代）', copy: '資金計画と立地戦略を見直し、開業後半年で黒字化を達成。', area: '東京都', year: '2023年', dept: '内科' },
  { tag: '小児科クリニック', name: 'B先生（30代）', copy: 'Web集患を強化し、開業1年で地域で選ばれるクリニックに。', area: '神奈川県', year: '2022年', dept: '小児科' },
  { tag: '皮膚科クリニック', name: 'C先生（50代）', copy: '競合が多いエリアでも差別化で安定した経営を重視。', area: '大阪府', year: '2023年', dept: '皮膚科' },
];

export default function Cases() {
  return (
    <section className="section pale casesSection">
      <div className="container caseContainer">
        <h2 className="sectionTitle">実際の開業実例</h2>
        <div className="caseGrid">
          {cases.map((item) => (
            <div className="caseCard" key={item.name}>
              <span>{item.tag}</span>
              <h3>{item.name}</h3>
              <p className="caseCopy">{item.copy}</p>
              <p>開業エリア：{item.area}</p>
              <p>開業年：{item.year}</p>
              <p>診療科：{item.dept}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
