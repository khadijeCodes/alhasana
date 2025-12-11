// src/App.jsx
import React, { useState } from 'react';
import EmotionSelector from './components/EmotionSelector.jsx';
import RecommendationCard from './components/RecommendationCard.jsx';
import Help from './pages/Help.jsx';
import AllEmotions from './components/AllEmotions.jsx';

const recommendations = {
  // اضطرابات القلق
  "الخوف": {
    name: { arabic: "السلام" },
    explanation: " (قوله الله تعالى /أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ/)عندما تذكر الله عز وجل يورث الامن والطمأنينة والسلام فابحثوا عن كل شي وفي كل شي فليس في الارض كلها شي يمنحكم السعادة الا ان تذكروا الله ",
    emoji: "🕊️",
    hadith: {
      text: "اكتب هنا نص الحديث باختصار بصياغتك أنت.",
      source: "رواه فلان في كتاب كذا."
    }
  },

  "القلق": {
    name: { arabic: "الوكيل" },
    explanation: "الوكيل يعني الذي يكفي عباده ويتولى أمورهم كلها بكمال علمٍ وإحاطة وقدرة وحكمة، فهو القائم بتدبير الخلق إيجادًا ورزقًا وحفظًا ورعايةً دون نقص أو عجز عندما تتوكل على الله حق التوكل تفوض امورك الصعبة اليه وتهدا ويطمئن قلبك ",
    emoji: "🤲"
  },

  "القلق من الرزق": {
    name: { arabic: "الرزاق" },
    explanation: "(قال تعالى: وفي السماء رزقكم وما توعدون)التقليل من الرزق ليس تقليلًا في الحاجة، بل هو حكمة من الله ليقوّي صلتك به ويعلّمك الاعتماد عليه,فالله لم يطلب منك صلاة الغد، فلماذا تخشى رزق الغد؟ إنما تملك اللحظة التي أنت فيها الآن، لحظة الحاضر التي كتب الله لك فيها رزقك وقدّره بعلمه وحكمته، فجعل رزقك في السماء لا على الأرض، ليطمئن قلبك أن رزقك محفوظ عند رب كريم لا تُغلق دونه الأبواب.",
    emoji: "🌾"
  },

  "التوتر": {
    name: { arabic: "اللطيف" },
    explanation: "هو اللطيف الذي يعلم دقائق الأمور ويُدبّرها برفق، فيقدّر لك الخير في موضع لا تراه، ويمدّك بعطائه في لحظة لا تتوقعها. لطفه لا يُدرك بالبصر، بل يُحسّ بالقلب، فهو يُهيّئ الأسباب في الخفاء، ويحنو على عباده من حيث لا يشعرون. من تأمل في لطف الله وجد أن كل تأخير كان لحكمة، وكل منع كان حفظًا، وكل ابتلاء كان طريقًا لرحمة خفية ",
    emoji: "🌿"
  },

  // الاضطرابات الاكتئابية
  "انكسار الخاطر": {
    name: { arabic: "الجبّار" },
    explanation: "الجبار هو الذي يرحم المظلومين، ويقهر الظالمين بعدله، فهو أعظم من كل جبار، وعدله لا يُجارى ولا يُرد...",
    emoji: "💔"
  },

  "الحزن": {
    name: { arabic: "الرحيم" },
    explanation: "هو الرحيم الذي وسعت رحمته كل شيء...",
    emoji: "💧"
  },

  "الاكتئاب": {
    name: { arabic: "المجيب" },
    explanation: "المجيب هو الذي يجيب دعاء الداعي إذا دعاه...",
    emoji: "✨"
  },

  "الشعور بالوحدة": {
    name: { arabic: "القريب" },
    explanation: "عندما تتأمل في اسم الله القريب يزيد الرجاء والطمأنينة...",
    emoji: "🤝"
  },

  "عدم الرضا": {
    name: { arabic: "الحكيم" },
    explanation: "عندما تدرك أن الله الحكيم هو الذي يفعل كل شيء لحكمة بالغة...",
    emoji: "🌤️"
  },

  // الضياع والتشتت
  "الضياع": {
    name: { arabic: "الهادي" },
    explanation: "حين يشعر المؤمن بالتشتّت، وأنه لا يعرف أي طريق يسلك...",
    emoji: "🧭"
  },

  "الحيرة": {
    name: { arabic: "العليم" },
    explanation: "لا تعرف ربك حق المعرفة إلا إذا آمنت أن علمه محيط بكل شيء...",
    emoji: "💡"
  },

  "التشتت": {
    name: { arabic: "الجامع" },
    explanation: "الجامع يجمع شتات القلب ويعيد ترتيب الأولويات",
    emoji: "🧩"
  },

  "فقدان الثقة بالنفس": {
    name: { arabic: "المعز" },
    explanation: "ومن كمال عزّته أن يجعل كل أمور المؤمن خيرًا...",
    emoji: "🛡️"
  },

  // الغضب والصراع الداخلي
  "الغضب": {
    name: { arabic: "الحليم" },
    explanation: "من صفات الله الحليم أنه لا يعاجل عباده بالعقوبة...",
    emoji: "🔥"
  },

  "الظلم": {
    name: { arabic: "العدل" },
    explanation: "فاعلم علم اليقين أن الظالم لا يفلت من عدل الله...",
    emoji: "⚖️"
  },

  "القهر": {
    name: { arabic: "الجبار، المنتقم" },
    explanation: "الجبار والمنتقم يذكّران بعدالة الله وحفظ الحقوق",
    emoji: "🛡️"
  },

  "الذنب": {
    name: { arabic: "الغفور" },
    explanation: "من تمام رحمة الله بالمؤمنين أنه يوم القيامة يستر ذنوبهم...",
    emoji: "🤲"
  },

  "تأنيب الضمير": {
    name: { arabic: "التواب" },
    explanation: "التواب يقبل التوبة ويرد السلام للنفس",
    emoji: "🕊️"
  },

  "الحسد": {
    name: { arabic: "الغني" },
    explanation: "التذكّر بغناه يطهر القلب من الحسد",
    emoji: "💎"
  },

  "الغيرة": {
    name: { arabic: "الواسع" },
    explanation: "الواسع يرزق السعة في القلب ويخفف قيود الغيرة",
    emoji: "🌌"
  },

  "الاحتياج العاطفي": {
    name: { arabic: "الودود" },
    explanation: "حبّ الصحابة لرسول الله صلى الله عليه وسلم جعلهم يقدّمون أغلى ما يملكون...",
    emoji: "🤍"
  },

  "الاطمئنان ": {
    name: { arabic: "المؤمن" },
    explanation: "حين يركن الإنسان إلى الدنيا ويأنس بها وينسى خالقه...",
    emoji: "🛡️"
  }
};

export default function App() {
  const [showAll, setShowAll] = useState(false);
  const [showAllEmotions, setShowAllEmotions] = useState(false);
  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [showHelp, setShowHelp] = useState(false);

  const go = (emotion) => {
    const tryKeys = [
      emotion,
      `ال${emotion}`,
      emotion.replace(/^ال/, ''),
    ];
    let found = null;

    for (const k of tryKeys) {
      if (recommendations[k]) {
        found = recommendations[k];
        break;
      }
    }

    if (!found) {
      const lower = emotion.trim();
      for (const [k, v] of Object.entries(recommendations)) {
        if (k.includes(lower) || lower.includes(k.replace(/^ال/, ''))) {
          found = v;
          break;
        }
      }
    }

    setSelectedEmotion(found ?? null);
    setShowAll(false);
    setShowAllEmotions(false);
    setShowHelp(false);
  };

  // صفحة "اكتشف شعورك" مع كل التفاصيل
  if (showAll) {
    return (
      <div style={{ padding: 20, background: '#f8f5ff', minHeight: '100vh' }}>
        <h2 style={{ textAlign: 'center', fontSize: 32, margin: '20px 0', color: '#5d3fd3' }}>
          اكتشف شعورك وعلاجه بالأسماء الحسنى
        </h2>

        <div style={{ display: 'grid', gap: 20, maxWidth: 900, margin: '0 auto' }}>
          {Object.entries(recommendations).map(([emotion, data]) => (
            <div
              key={emotion}
              onClick={() => go(emotion)}
              style={{
                background: 'white',
                borderRadius: 20,
                padding: 20,
                boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s',
                textAlign: 'center'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontSize: 60, marginBottom: 10 }}>{data.emoji}</div>
              <h3 style={{ fontSize: 26, margin: '10px 0', color: '#333' }}>{emotion}</h3>
              <p style={{ fontSize: 22, fontWeight: 'bold', color: '#4a7', margin: '10px 0' }}>
                {data.name.arabic}
              </p>
              <p style={{ color: '#666', lineHeight: 1.6 }}>{data.explanation}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button
            onClick={() => setShowAll(false)}
            style={{
              padding: '15px 50px',
              fontSize: 22,
              background: '#ddd6fe',
              border: 'none',
              borderRadius: 50,
              cursor: 'pointer',
              boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
            }}
          >
            رجوع
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 24px', background: '#fff', borderBottom: '1px solid #eee' }}>
        <div style={{ fontSize: 18, fontWeight: '700', color: '#5d3fd3' }}>اكتشف شعورك</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => { setShowHelp(true); setShowAll(false); setShowAllEmotions(false); setSelectedEmotion(null); }}
            style={{ padding: '6px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', background: '#f0f0ff' }}
          >
            📘 مساعدة
          </button>
          <button
            onClick={() => { setShowHelp(false); setShowAll(true); setShowAllEmotions(false); setSelectedEmotion(null); }}
            style={{ padding: '6px 10px', borderRadius: 8, border: 'none', cursor: 'pointer' }}
          >
            🔎 اكتشف
          </button>
          <button
            onClick={() => { setShowHelp(false); setShowAll(false); setShowAllEmotions(true); setSelectedEmotion(null); }}
            style={{ padding: '6px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', background: '#e0f2fe' }}
          >
            😊 كل المشاعر
          </button>
        </div>
      </header>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 56px)', background: '#f8f5ff' }}>
        {/* Sidebar */}
        <aside style={{ width: 260, borderRight: '1px solid #eee', padding: 20, boxSizing: 'border-box', background: '#fff' }}>
          <h2 style={{ marginTop: 0, color: '#5d3fd3' }}>القائمة</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button onClick={() => { setShowHelp(true); setShowAll(false); setShowAllEmotions(false); setSelectedEmotion(null); }} style={{ padding: '10px 12px', borderRadius: 8, border: 'none', cursor: 'pointer', background: '#f0f0ff' }}>📘 Help</button>
            <button onClick={() => { setShowHelp(false); setShowAll(true); setShowAllEmotions(false); }} style={{ padding: '10px 12px', borderRadius: 8, border: 'none', cursor: 'pointer' }}>🔎 اكتشف الشعور (قائمة)</button>
            <button onClick={() => { setShowHelp(false); setShowAll(false); setShowAllEmotions(true); }} style={{ padding: '10px 12px', borderRadius: 8, border: 'none', cursor: 'pointer', background: '#e0f2fe' }}>😊 كل المشاعر</button>
          </div>
          <hr style={{ margin: '16px 0' }} />
          <p style={{ color: '#666', fontSize: 14 }}>اختر شعورًا من اليمين أو افتح المساعدة لشرح كل حالة.</p>
        </aside>

        {/* Main content area */}
        <main style={{ flex: 1, padding: 40 }}>
          {!selectedEmotion ? (
            <>
              {showHelp ? (
                <Help />
              ) : showAllEmotions ? (
                <AllEmotions
                  onEmotionSelect={go}
                  onBack={() => setShowAllEmotions(false)}
                />
              ) : (
                <EmotionSelector onEmotionSelect={go} />
              )}
            </>
          ) : (
            <RecommendationCard
              recommendation={selectedEmotion}
              onReset={() => setSelectedEmotion(null)}
            />
          )}
        </main>
      </div>
    </div>
  );
}
