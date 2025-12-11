// src/components/EmotionSelector.jsx
import React, { useState, useEffect } from 'react';

export default function EmotionSelector({ onEmotionSelect, selectedEmotion }) {
  const [selected, setSelected] = useState(selectedEmotion);

  // تحديث بيانات المجموعات حسب تصنيف المستخدم (مع ربط أسماء الله)
  const groups = [
    {
      title: '   اضطرابات القلق',
      items: [
        { label: 'الخوف', emoji: '😱', bg: '#F8EDEB', allah: 'السلام' },
        { label: 'القلق', emoji: '😟', bg: '#F0F4FF', allah: 'الوكيل' },
        { label: 'القلق من الرزق', emoji: '🔮', bg: '#E8F0FF', allah: 'الرزاق' },
        { label: 'التوتر', emoji: '😩', bg: '#FFF4E6', allah: 'اللطيف' },
      ]
    },
    {
      title: ' الاضطرابات الاكتئابية',
      items: [
        { label: 'انكسار الخاطر', emoji: '💔', bg: '#FFF0F2', allah: 'الجبّار' },
        { label: 'الحزن', emoji: '😢', bg: '#FFF0F0', allah: 'الرحيم' },
        { label: 'الاكتئاب', emoji: '😔', bg: '#F4EEF8', allah: ' المجيب' },
        { label: 'الشعور بالوحدة', emoji: '🫥', bg: '#F0F8FF', allah: 'القريب' },
        { label: 'عدم الرضا', emoji: '😕', bg: '#FFF6F6', allah: 'الحكيم ' },
      ]
    },
    {
      title: 'الضياع والتشتت',
      items: [
        { label: 'الضياع', emoji: '🧭', bg: '#F0FFF4', allah: 'الهادي' },
        { label: 'الحيرة', emoji: '🤷‍♂️', bg: '#FFFDF0', allah: 'العليم' },
        { label: 'التشتت', emoji: '🤯', bg: '#F6F6FF', allah: 'الجامع' },
        { label: 'فقدان الثقة بالنفس', emoji: '😕', bg: '#FFF5F8', allah: 'المعز' },
      ]
    },
    {
      title: 'الغضب والصراع الداخلي',
      items: [
        { label: 'الغضب', emoji: '😡', bg: '#FFF0F0', allah: 'الحليم' },
        { label: 'الظلم', emoji: '⚖️', bg: '#FFF7F0', allah: 'العدل' },
        { label: 'القهر', emoji: '😤', bg: '#FFF3F3', allah: 'الجبار، المنتقم' },
        { label: 'الذنب', emoji: '😔', bg: '#F0F0F4', allah: 'الغفور' },
        { label: 'تأنيب الضمير', emoji: '🤦‍♂️', bg: '#FFF6F6', allah: 'التواب' },
        { label: 'الحسد', emoji: '😒', bg: '#FFF8F0', allah: 'الغني' },
        { label: 'الغيرة', emoji: '😠', bg: '#FFF2F0', allah: 'الواسع' },
        { label: 'الاحتياج العاطفي', emoji: '🤍', bg: '#FFF7FA', allah: 'الودود' },
      ]
    }
  ];

  const speakName = (name) => {
    if (!name) return;
    if (!speechEnabled) return;
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const utter = new SpeechSynthesisUtterance(name);
    utter.lang = 'ar-SA';
    utter.rate = 0.95;
    utter.pitch = 1;

    // Try to select an Arabic voice if available
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
      const arVoice = voices.find(v => v.lang && v.lang.startsWith('ar')) || voices[0];
      if (arVoice) utter.voice = arVoice;
    }

    // play (some browsers require user interaction which we have on click)
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // ignore errors silently
      console.warn('Speech synthesis failed', e);
    }
  };

  const [speechEnabled, setSpeechEnabled] = useState(true);

  useEffect(() => {
    try {
      const v = window.localStorage.getItem('speechEnabled');
      if (v !== null) setSpeechEnabled(v === 'true');
    } catch (e) {
      // ignore
    }
  }, []);

  const toggleSpeech = () => {
    const next = !speechEnabled;
    setSpeechEnabled(next);
    try { window.localStorage.setItem('speechEnabled', next ? 'true' : 'false'); } catch (e) {}
  };

  const handleEmotionSelect = (emo) => {
    const label = emo?.label ?? emo;
    setSelected(label);
    if (onEmotionSelect) {
      onEmotionSelect(label);
    }

    // speak the mapped Allah name if provided
    if (emo && emo.allah) {
      // small timeout to ensure voices list is populated in some browsers
      setTimeout(() => speakName(emo.allah), 50);
    }
  };

  return (
    <section style={{ padding: '24px', textAlign: 'center', background: '#FFFFFF', fontFamily: 'sans-serif' }}>
      <style>{`
        .emotion-group { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; justify-items: center; margin-bottom: 20px; }
        .emotion-button { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 80px; height: 100px; border-radius: 50%; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.1); transition: transform 0.2s, box-shadow 0.3s; }
        .group-title { text-align: right; margin: 0 0 8px 0; font-weight: 600; color: #444; padding: 0 8px; }
        .group-separator { border-top: 1px solid #eee; margin: 12px 0 18px; padding-top: 12px; }

        /* Responsive: make each group horizontally scrollable on small screens */
        @media (max-width: 600px) {
          .emotion-group { display: flex; flex-wrap: nowrap; overflow-x: auto; padding: 8px 6px; }
          .emotion-button { flex: 0 0 auto; min-width: 80px; margin-right: 8px; }
        }
      `}</style>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <h2 style={{ fontSize: '28px', color: '#333', marginBottom: '32px' }}>كيف تشعر اليوم؟</h2>
        <button
          onClick={toggleSpeech}
          aria-pressed={speechEnabled}
          title={speechEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
          style={{
            marginLeft: 12,
            marginBottom: '32px',
            padding: '8px 10px',
            fontSize: 18,
            borderRadius: 10,
            border: '1px solid #e4e4e4',
            background: speechEnabled ? '#fff8e1' : '#f4f4f6',
            cursor: 'pointer'
          }}
        >
          {speechEnabled ? '🔊 كتم: إيقاف' : '🔇 تشغيل'}
        </button>
      </div>
      {
        // استخدم مجموعة المصنفة السابقة
        groups.map((group, idx) => (
          <div key={idx} style={{ width: '100%' }}>
            <h3 className="group-title">{group.title}</h3>
            <div className="emotion-group">
              {group.items.map((emo) => {
                const isSelected = selected === emo.label;
                return (
                  <button
                    key={emo.label}
                    className="emotion-button"
                    onClick={() => handleEmotionSelect(emo)}
                    aria-pressed={isSelected}
                    style={{
                      border: isSelected ? '3px solid #f5d06b' : 'none',
                      background: emo.bg,
                      transform: isSelected ? 'scale(1.05)' : 'scale(1)'
                    }}
                  >
                    <span style={{ fontSize: '40px', marginBottom: '8px' }}>{emo.emoji}</span>
                    <span style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>{emo.label}</span>
                  </button>
                );
              })}
            </div>
            {idx < groups.length - 1 && <div className="group-separator" />}
          </div>
        ) )
      }
      {/* زر الاكتشاف موجود في App.jsx، وحذفه من هنا لتفادي التكرار */}
    </section>
  );
}