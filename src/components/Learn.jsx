import {
  AlertTriangle,
  PieChart,
  MapPinned,
  UsersRound,
} from 'lucide-react';

const items = [
  ['開業に失敗する\n時の特徴', AlertTriangle],
  ['開業前に必要な\n資金計画', PieChart],
  ['立地選定で\n見るべきポイント', MapPinned],
  ['集患で重要な\n考え方', UsersRound],
];

export default function Learn() {
  return (
    <section className="section lightBlue compactTop">
      <div className="container">
        <h2 className="sectionTitle">本セミナーでわかること</h2>

        <div className="learnGrid">
          {items.map(([text, Icon]) => (
            <div className="learnCard" key={text}>
              <div className="learnIcon">
                <Icon size={52} strokeWidth={1.6} />
              </div>

              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}