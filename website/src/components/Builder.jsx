import React, { useState } from 'react';

const Builder = () => {
    const [modelFile, setModelFile] = useState(null);
    const [productFile, setProductFile] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    // Reusable Upload Component
    const ImageUpload = ({ label, file, setFile }) => {
        const [isDragging, setIsDragging] = useState(false);

        const handleDrag = (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (e.type === 'dragenter' || e.type === 'dragover') {
                setIsDragging(true);
            } else if (e.type === 'dragleave') {
                setIsDragging(false);
            }
        };

        const handleDrop = (e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragging(false);
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                setFile(e.dataTransfer.files[0]);
            }
        };

        return (
            <div
                onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
                style={{
                    border: `2px dashed ${isDragging ? '#111' : '#ddd'}`,
                    borderRadius: 'var(--radius-md)',
                    padding: '2rem 1rem',
                    textAlign: 'center',
                    background: isDragging ? '#fafafa' : 'white',
                    transition: 'all 0.2s',
                    cursor: 'pointer',
                    position: 'relative',
                    flex: 1
                }}
            >
                <input
                    type="file"
                    onChange={(e) => setFile(e.target.files[0])}
                    style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }}
                />
                {!file ? (
                    <>
                        <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>📂</div>
                        <p style={{ fontWeight: 500, marginBottom: '0.25rem' }}>{label}</p>
                        <p style={{ fontSize: '0.75rem', color: '#888' }}>Drag & drop or browse</p>
                    </>
                ) : (
                    <div>
                        <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>✅</div>
                        <p style={{ fontWeight: 600, fontSize: '0.9rem', wordBreak: 'break-all' }}>{file.name}</p>
                        <p style={{ fontSize: '0.75rem', color: '#4caf50' }}>Ready</p>
                    </div>
                )}
            </div>
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!modelFile || !productFile) {
            alert("Please upload both Model and Product images.");
            return;
        }

        setIsSubmitting(true);

        const formData = new FormData(e.target);

        // Rename and append files
        // Helper to rename file
        const renameFile = (originalFile, newNameBase) => {
            const extension = originalFile.name.split('.').pop();
            return new File([originalFile], `${newNameBase}.${extension}`, { type: originalFile.type });
        };

        const renamedModel = renameFile(modelFile, 'model');
        const renamedProduct = renameFile(productFile, 'product');

        // Note: The 'file' input from the form will naturally be empty or just one of them.
        // We manually append the specific files we want to send.
        // We delete any auto-included file fields to avoid confusion/duplication if they existed
        // (though our inputs inside helper component don't have 'name' attributes exposed to the parent form comfortably without hidden inputs, so manual append is best)

        formData.append('model', renamedModel);
        formData.append('product', renamedProduct);

        try {
            const response = await fetch('https://n2eeljoshi.app.n8n.cloud/webhook-test/test', {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                setSubmitted(true);
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Error submitting form. Please check your connection.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="builder" style={{ padding: '6rem 0 8rem', background: '#fafafa' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Create Your Ad</h2>
                    <p className="text-subhead">Upload your assets, tell us the vibe, and get a winner.</p>
                </div>

                <div style={{
                    background: 'white', borderRadius: 'var(--radius-lg)',
                    padding: '3rem', boxShadow: 'var(--shadow-sm)'
                }}>
                    {!submitted ? (
                        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '2rem' }}>

                            {/* Images Section */}
                            <div>
                                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.75rem' }}>Upload Assets</label>
                                <div style={{ display: 'flex', gap: '1rem', flexDirection: 'row' }}>
                                    <ImageUpload label="Model Image" file={modelFile} setFile={setModelFile} />
                                    <ImageUpload label="Product Image" file={productFile} setFile={setProductFile} />
                                </div>
                            </div>

                            {/* Ad Description */}
                            <div>
                                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Ad Description</label>
                                <textarea
                                    name="description"
                                    placeholder="Describe your ad concept. E.g. A high-energy unboxing video for Gen-Z..."
                                    rows="4"
                                    style={{
                                        width: '100%', padding: '1rem', borderRadius: 'var(--radius-sm)',
                                        border: '1px solid #ddd', fontSize: '1rem', fontFamily: 'inherit'
                                    }}
                                    required
                                ></textarea>
                            </div>

                            {/* Selectors */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Platform</label>
                                    <select name="platform" style={selectStyle}>
                                        <option>TikTok</option>
                                        <option>Instagram Reels</option>
                                        <option>YouTube Shorts</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Aspect Ratio</label>
                                    <select name="aspectRatio" style={selectStyle}>
                                        <option>9:16 (Vertical)</option>
                                        <option>1:1 (Square)</option>
                                        <option>16:9 (Horizontal)</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Tone</label>
                                    <select name="tone" style={selectStyle}>
                                        <option>Authentic / UGC</option>
                                        <option>High Energy / Hype</option>
                                        <option>ASMR / Satisfying</option>
                                        <option>Educational</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Ad Type</label>
                                    <select name="adType" style={selectStyle}>
                                        <option>Unboxing</option>
                                        <option>Testimonial</option>
                                        <option>Problem/Solution</option>
                                        <option>Lifestyle Showcase</option>
                                    </select>
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Your Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="name@company.com"
                                    required
                                    style={{
                                        width: '100%', padding: '1rem', borderRadius: 'var(--radius-sm)',
                                        border: '1px solid #ddd', fontSize: '1rem'
                                    }}
                                />
                            </div>

                            {/* Consent */}
                            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                                <input type="checkbox" id="consent" name="consent" required style={{ marginTop: '0.25rem' }} />
                                <label htmlFor="consent" style={{ fontSize: '0.875rem', color: '#555', lineHeight: '1.4' }}>
                                    I confirm that I have the rights to the uploaded assets and consent to Gemini 3.0 processing my data to generate this ad.
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={isSubmitting}
                                style={{ width: '100%', padding: '1.25rem', marginTop: '1rem', opacity: isSubmitting ? 0.7 : 1 }}
                            >
                                {isSubmitting ? 'Sending...' : 'Generate Ad Magic ✨'}
                            </button>
                        </form>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '4rem 0' }} className="reveal">
                            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🎉</div>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1rem' }}>Thank you for submitting your AI UGC ad.</h3>
                            <p style={{ color: '#666', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem' }}>
                                You’ll receive the video link at your email shortly.
                            </p>
                            <button className="btn btn-secondary" onClick={() => { setSubmitted(false); setModelFile(null); setProductFile(null); }}>
                                Create another ad
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

const selectStyle = {
    width: '100%', padding: '0.875rem', borderRadius: 'var(--radius-sm)',
    border: '1px solid #ddd', fontSize: '1rem', backgroundColor: 'white',
    appearance: 'none', backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")',
    backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '0.65em'
};

export default Builder;
