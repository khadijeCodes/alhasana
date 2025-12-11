// src/components/RecommendationCard.jsx
import React, { useState } from 'react';
import './RecommendationCard.css';

function RecommendationCard({ recommendation, onReset }) {
  const [showFullHadith, setShowFullHadith] = useState(false);

  if (!recommendation) return null;

  const arabic       = recommendation?.name?.arabic ?? '';
  const explanation  = recommendation?.explanation ?? '';
  const emoji        = recommendation?.emoji ?? '';
  const hadithText   = recommendation?.hadith?.text ?? '';
  const hadithSource = recommendation?.hadith?.source ?? '';

  const hadithPreview =
    hadithText.length > 100 ? `${hadithText.substring(0, 100)}...` : hadithText;

  return (
    <section className="recommendation-card">
      <div className="allah-name">
        <h3>{emoji} {arabic}</h3>
      </div>

      <div className="explanation">
        <h4>المعنى والتأثير العلاجي</h4>
        <p>{explanation}</p>
      </div>

      {hadithText && (
        <div className="hadith-section">
          <h4>حديث نبوي شريف</h4>
          <p className="hadith-text">
            {showFullHadith ? hadithText : hadithPreview}
          </p>
          {hadithText.length > 100 && (
            <button
              onClick={() => setShowFullHadith(!showFullHadith)}
              aria-label={showFullHadith ? 'إخفاء الحديث' : 'قراءة المزيد عن الحديث'}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary-gold)',
                cursor: 'pointer',
                fontSize: '0.9rem',
                marginBottom: '1rem'
              }}
            >
              {showFullHadith ? 'إخفاء' : 'قراءة المزيد'}
            </button>
          )}
          {hadithSource && <p className="hadith-source">{hadithSource}</p>}
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <button
          onClick={() => {
            const text = `${arabic}\n\n${explanation}`;
            if (navigator.share) {
              navigator.share({ title: arabic || 'توصية علاجية', text });
            } else {
              navigator.clipboard.writeText(text);
              alert('تم نسخ النص للمشاركة 🌿');
            }
          }}
          style={{
            background: 'var(--gradient-secondary)',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            padding: '0.5rem 1.5rem',
            fontSize: '0.9rem',
            cursor: 'pointer',
            marginRight: '1rem'
          }}
        >
          مشاركة
        </button>
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button
          onClick={onReset}
          aria-label="اختيار شعور آخر"
          style={{
            background: 'var(--gradient-primary)',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            padding: '0.8rem 2rem',
            fontSize: '1rem',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          اختيار شعور آخر
        </button>
      </div>
    </section>
  );
}

export default RecommendationCard;
