import axios from "axios";
import { useState } from "react";
import "./google.css";

const GoogleTranslate = () => {
    const [lang, setLang] = useState('en');
    const [lang2, setLang2] = useState('ru');
    const [text, setText] = useState('');
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const Translate = async () => {
        if (!text.trim()) return;
        setIsLoading(true);
        try {
            const responce = await axios({
                method: 'POST',
                url: 'https://google-api31.p.rapidapi.com/gtranslate',
                headers: {
                    'x-rapidapi-key': '3acc76c17dmshb1b742e5beeeea5p1eca63jsn7d438a2f4b79',
                    'x-rapidapi-host': 'google-api31.p.rapidapi.com',
                    'Content-Type': 'application/json'
                },
                data: {
                    text: text,
                    to: lang2,
                    from_lang: lang
                }
            });
            if(responce.status === 200) {
                setResult(responce.data.translated_text);
            }
        } catch (error) {
            console.error(error);
            setResult('Error translating text. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="translate-container">
            <h1 className="translate-header">🌐 Translate</h1>
            
            <div className="panels-wrapper">
                {/* Source Panel */}
                <div className="translate-panel">
                    <div className="panel-header">
                        <select className="lang-select" value={lang} onChange={(e) => setLang(e.target.value)}>
                            <option value="en">English</option>
                            <option value="ru">Russian</option>
                            <option value="es">Spanish</option>
                            <option value="fr">French</option>
                            <option value="de">German</option>
                            <option value="it">Italian</option>
                            <option value="ja">Japanese</option>
                            <option value="ko">Korean</option>
                            <option value="zh-CN">Chinese (Simplified)</option>
                        </select>
                    </div>
                    <textarea 
                        className="translate-box"
                        placeholder="Enter text here..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    ></textarea>
                </div>
                
                {/* Target Panel */}
                <div className="translate-panel">
                    <div className="panel-header">
                        <select className="lang-select" value={lang2} onChange={(e) => setLang2(e.target.value)}>
                            <option value="en">English</option>
                            <option value="ru">Russian</option>
                            <option value="es">Spanish</option>
                            <option value="fr">French</option>
                            <option value="de">German</option>
                            <option value="it">Italian</option>
                            <option value="ja">Japanese</option>
                            <option value="ko">Korean</option>
                            <option value="zh-CN">Chinese (Simplified)</option>
                        </select>
                    </div>
                    <textarea 
                        className="translate-box readonly"
                        placeholder="Translation will appear here..."
                        value={result}
                        readOnly
                    ></textarea>
                </div>
            </div>
            
            <div className="action-row">
                <button className="btn-translate" onClick={Translate} disabled={isLoading}>
                    {isLoading ? 'Translating...' : '✨ Translate'}
                </button>
            </div>
        </div>
    )
}

export default GoogleTranslate;