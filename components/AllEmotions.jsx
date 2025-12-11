// src/components/AllEmotions.jsx   ←← احفظ هذا الملف الجديد
import React from 'react';

const allEmotions = [
  { name: 'الخوف',     emoji: 'fear',     desc: 'شعور طبيعي يحذرنا من الخطر، لكن إذا زاد يصبح قلقًا يسرق راحتنا.' },
  { name: 'القلق',     emoji: 'worried',  desc: 'التفكير الزائد في المستقبل، والله هو الوكيل الذي يكفيك كل شيء.' },
  { name: 'التشتت',    emoji: 'thinking', desc: 'عدم القدرة على التركيز، والهادي هو من يهدي القلب والعقل.' },
  { name: 'التوتر',    emoji: 'tense',    desc: 'ضغط جسدي ونفسي من كثرة المسؤوليات، والسلام هو من يهدئ القلوب.' },
  { name: 'ضعف',       emoji: 'weak',     desc: 'الشعور بقلة الحيلة، والقوي هو من يعطيك قوة من عنده.' },
  { name: 'إرهاق',     emoji: 'tired',    desc: 'التعب الجسدي والنفسي، والقيوم لا ينام ولا يتعب.' },
  { name: 'استسلام',  emoji: 'sad',      desc: 'فقدان الأمل، والصبور يعلمك الصبر الجميل.' },
  { name: 'إحباط',     emoji: 'angry',    desc: 'عدم تحقق الأمنيات، والفتاح يفتح لك أبواب الفرج.' },
  { name: 'وحدة',      emoji: 'lonely',   desc: 'الشعور بالبعد عن الناس، واللطيف معك أينما كنت.' },
  { name: 'حساسية',   emoji: 'crying',   desc: 'البكاء السريع والتأثر، والرحمن يحتويك برحمته.' },
  { name: 'حسد',       emoji: 'angry',    desc: 'تمني زوال نعمة الغير، والعدل يعطي كل ذي حق حقه.' },
  { name: 'ذنب',       emoji: 'sad',      desc: 'تأنيب الضمير، والغفار يغفر لمن تاب.' },
  { name: 'فتور',     emoji: 'neutral',  desc: 'ضعف الهمة والعبادة، والنور ينير قلبك من جديد.' },
  { name: 'شك',        emoji: 'thinking', desc: 'التردد في اليقين، والمبين يوضح لك الحق.' },
  { name: 'ضيق',      emoji: 'pensive',  desc: 'ضيق الصدر، والواسع يوسع لك في رزقك وصدرك.' },
  { name: 'حزن',      emoji: 'crying',   desc: 'ألم في القلب، والجبار يجبر كسر قلبك.' },
];

export default function AllEmotions({ onEmotionSelect, onBack }) {
  return (
    <div style={{
      padding: '24px 16px',
      background: 'linear-gradient(to bottom, #e0f7fa, #fff8e1)',
      minHeight: '100vh',
      textAlign: 'center'
    }}>
      <h2 style={{ fontSize: '28px', marginBottom: '30px', color: '#2c3e50' }}>
        كل المشاعر التي قد تمر بها
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        maxWidth: '1100px',
        margin: '0 auto'
      }}>
        {allEmotions.map((e) => (
          <div
            key={e.name}
            onClick={() => onEmotionSelect(e.name)}
            style={{
              background: 'white',
              padding: '20px',
              borderRadius: '20px',
              boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseOver={(ev) => ev.currentTarget.style.transform = 'translateY(-8px)'}
            onMouseOut={(ev) => ev.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ fontSize: '60px', marginBottom: '12px' }}>{e.emoji}</div>
            <h3 style={{ fontSize: '20px', margin: '12px 0', color: '#2c3e50' }}>{e.name}</h3>
            <p style={{ color: '#555', lineHeight: '1.6', fontSize: '15px' }}>{e.desc}</p>
          </div>
        ))}
      </div>

      <button
        onClick={onBack}
        style={{
          marginTop: '40px',
          padding: '12px 30px',
          background: '#FFF3CD',
          border: 'none',
          borderRadius: '50px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        ← العودة
      </button>
    </div>
  );
}