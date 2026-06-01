import { BriefcaseMedical, CircleHelp, Calculator, FileQuestion } from 'lucide-react';

const items = [
  ['開業したい気持ちは\nあるけど\n失敗が怖い。', BriefcaseMedical],
  ['何から始めれば\nいいのか\nわからない。', CircleHelp],
  ['資金や収支などの\n見通しが不安。', Calculator],
  ['立地、集患などの\n判断や方法が\nわからない。', FileQuestion],
];

export default function Problems() {
  return (
    <section className="section lightBlue">
      <div className="container">
        <h2 className="sectionTitle">こんな悩みはありませんか？</h2>

        <div className="problemGrid">
          {items.map(([text, Icon]) => (
            <div className="problemCard" key={text}>
              
              <div className="problemIcon">
                <Icon size={42} strokeWidth={1.5} />
              </div>

              <p>{text}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}