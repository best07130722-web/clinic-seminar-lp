import {  CircleDollarSign, UserRoundX, MonitorPlay } from 'lucide-react';

const features = [
  { icon: CircleDollarSign, text: '参加費無料' },
  { icon: UserRoundX, text: '顔出し不要' },
  { icon: MonitorPlay, text: 'オンライン開催' },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container heroGrid">
        <div className="heroText">
          <p className="heroLead">勤務医を続けるか、<br />開業するか</p>
          <h1>その判断をする前に、<br />知っておくべきこと。</h1>
          <p className="heroDesc">開業医のリアル、失敗例、資金、立地、集患まで、「開業すべきか」を整理する医師向け無料セミナー</p>
          <div className="featureRow">
            {features.map(({ icon: Icon, text }) => (
              <div className="featureCircle" key={text}>
                <Icon size={34} strokeWidth={2} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="heroCta"><a href="#form" className="primaryBtn">無料でセミナーに参加する</a></div>
      </div>
    </section>
  );
}
