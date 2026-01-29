import React from 'react';

const SampleCard = ({ category, title, metrics, color }) => (
    <div className="card" style={{
        background: 'white', borderRadius: 'var(--radius-md)',
        overflow: 'hidden', boxShadow: 'var(--shadow-sm)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'pointer'
    }}>
        {/* Video Thumbnail Placeholder */}
        <div style={{
            height: '320px', background: color, position: 'relative',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
            <div style={{
                width: '60px', height: '60px', background: 'rgba(255,255,255,0.3)',
                borderRadius: '50%', backdropFilter: 'blur(4px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
                <div style={{
                    width: 0, height: 0,
                    borderTop: '10px solid transparent', borderBottom: '10px solid transparent',
                    borderLeft: '16px solid white', marginLeft: '4px'
                }}></div>
            </div>
            <span style={{
                position: 'absolute', top: '1rem', left: '1rem',
                background: 'white', padding: '4px 12px', borderRadius: '20px',
                fontSize: '0.75rem', fontWeight: 600, color: '#333'
            }}>
                {category}
            </span>
        </div>

        <div style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>{title}</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem', color: '#666' }}>
                <span>{metrics.views} • {metrics.likes}</span>
                <span style={{
                    background: '#E8F5E9', color: '#2E7D32', padding: '2px 8px',
                    borderRadius: '4px', fontWeight: 600, fontSize: '0.75rem'
                }}>
                    {metrics.ctr} CTR
                </span>
            </div>
        </div>
    </div>
);

const Samples = () => {
    return (
        <section id="samples" style={{ padding: '6rem 0', background: '#fcfcfc' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>See What’s Possible</h2>
                    <p className="text-subhead">High-performing creatives generated in minutes.</p>
                </div>

                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'
                }}>
                    <SampleCard
                        category="Skincare"
                        title="Glow Serum Unboxing"
                        metrics={{ views: '1.2M', likes: '85k', ctr: '4.2%' }}
                        color="linear-gradient(180deg, #a18cd1 0%, #fbc2eb 100%)"
                    />
                    <SampleCard
                        category="Tech"
                        title="Wireless Earbuds Review"
                        metrics={{ views: '890k', likes: '42k', ctr: '3.8%' }}
                        color="linear-gradient(to top, #accbee 0%, #e7f0fd 100%)"
                    />
                    <SampleCard
                        category="Supplements"
                        title="Morning Routine Shake"
                        metrics={{ views: '2.4M', likes: '120k', ctr: '5.1%' }}
                        color="linear-gradient(to top, #96fbc4 0%, #f9f586 100%)"
                    />
                </div>
            </div>
        </section>
    );
};

export default Samples;
