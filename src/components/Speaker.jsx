import { Image } from 'lucide-react';

export default function Speaker() {
  return (
    <section className="section pale">
      <div className="container narrow">
        <h2 className="sectionTitle">登壇者紹介</h2>
        <div className="speakerCard">
          <div className="speakerPhoto"><Image size={62} /></div>
          <div className="speakerText">
            <p className="speakerMeta">・・・・・・会　理事<br />・・・・・・病院・・科</p>
            <h3>山田 太郎</h3>
            <p>〇〇大学医学部卒業。臨床経験を経て、医療業界専門の開業・経営コンサルティングに従事。これまで200件以上のクリニック開業支援を行い、資金計画・立地選定・集患戦略まで一貫してサポートしている。勤務医が後悔しない開業判断を支援することを理念に、全国の医師向けセミナーにも多数登壇。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
