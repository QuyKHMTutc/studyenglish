import React, { useState, useEffect } from 'react';
import { Check, X, Trophy, RefreshCw, BookOpen, Star, ArrowRight, RotateCcw, Sparkles, Plus, Loader2, Volume2, Home, Trash2, Settings, Key, List, Search, MessageSquare, Wand2, Send, Edit3, Cloud } from 'lucide-react';
import { INITIAL_DATA } from './data';
// --- CẤU HÌNH API KEY ---
const HARDCODED_API_KEY = "AIzaSyDJt7yeLKElja9niyQbEkotxOb1kKhFKF8";

// --- DỮ LIỆU TỪ VỰNG GỐC ---
//const INITIAL_DATA = [


export default function App() {
  const getMergedData = (savedList, initialList) => {
    // Create a Set of standard words for fast lookup
    const standardWordSet = new Set(initialList.map(i => i.word.toLowerCase().trim()));

    // Identify custom words (words in savedList that are NOT in initialList)
    const customWords = savedList.filter(item =>
      !standardWordSet.has(item.word.toLowerCase().trim())
    );

    // Return: [Custom Words] + [Standard Words (in original order)]
    return [...customWords, ...initialList];
  };

  const [dataSource, setDataSource] = useState(() => {
    try {
      const savedData = localStorage.getItem('english_quiz_data');
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        // Always re-merge to ensure order and updates
        return getMergedData(parsedData, INITIAL_DATA);
      }
      return INITIAL_DATA;
    } catch (e) {
      console.error("Lỗi đọc LocalStorage", e);
      return INITIAL_DATA;
    }
  });

  useEffect(() => {
    localStorage.setItem('english_quiz_data', JSON.stringify(dataSource));
  }, [dataSource]);

  // ... (API Key state logic remains same)

  // ... (Rest of code)

  // --- RENDER GIAO DIỆN ---

  const checkForUpdates = (isManual = false) => {
    // Re-run the merge logic using current state
    const newData = getMergedData(dataSource, INITIAL_DATA);

    // Check if anything actually changed in length (optional optimization, 
    // but here we just want to enforce order and content)

    setDataSource(newData);
    localStorage.setItem('english_quiz_data', JSON.stringify(newData));

    if (isManual) {
      const customCount = newData.length - INITIAL_DATA.length;
      alert(`Đã cập nhật xong!\n- Tổng số từ: ${newData.length}\n- Từ vựng gốc: ${INITIAL_DATA.length}\n- Từ vựng riêng của bạn: ${customCount}`);
    }
  };

  const [userApiKey, setUserApiKey] = useState(() => {
    if (HARDCODED_API_KEY) return HARDCODED_API_KEY;
    return localStorage.getItem('gemini_api_key') || '';
  });

  useEffect(() => {
    if (!HARDCODED_API_KEY) {
      localStorage.setItem('gemini_api_key', userApiKey);
    }
  }, [userApiKey]);

  // Game States
  const [gameState, setGameState] = useState('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  // Modal States
  const [showTopicModal, setShowTopicModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showVocabModal, setShowVocabModal] = useState(false);
  const [showPracticeModal, setShowPracticeModal] = useState(false);
  const [showExplainModal, setShowExplainModal] = useState(false);

  // Feature States
  const [topicInput, setTopicInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStory, setGeneratedStory] = useState('');

  // Practice Mode States
  const [practiceWord, setPracticeWord] = useState(null);
  const [practiceInput, setPracticeInput] = useState('');
  const [practiceFeedback, setPracticeFeedback] = useState(null);

  // Explanation Mode States
  const [explainData, setExplainData] = useState(null);

  const [quizData, setQuizData] = useState([]);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  // --- LOGIC GAME & HELPERS ---
  const resetToDefault = () => {
    if (window.confirm("Bạn có chắc muốn xóa hết các từ vựng AI đã thêm và quay về danh sách gốc?")) {
      setDataSource(INITIAL_DATA);
      localStorage.setItem('english_quiz_data', JSON.stringify(INITIAL_DATA));
      window.location.reload();
    }
  };

  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const prepareQuestions = (sourceData, count = 10) => {
    const shuffledWords = shuffleArray(sourceData);
    const selectedWords = shuffledWords.slice(0, Math.min(count, shuffledWords.length));

    return selectedWords.map(item => {
      const correctMeaning = item.meaning;
      const otherMeanings = dataSource
        .filter(i => i.word !== item.word)
        .map(i => i.meaning);

      const wrongOptions = shuffleArray(otherMeanings).slice(0, 3);
      const options = shuffleArray([correctMeaning, ...wrongOptions]);

      return {
        ...item,
        correctAnswer: correctMeaning,
        options: options
      };
    });
  };

  const startGame = () => {
    const questions = prepareQuestions(dataSource, 1263);
    setQuizData(questions);
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setWrongAnswers([]);
    setGeneratedStory('');
    resetQuestionState();
  };

  const startReviewMistakes = () => {
    const questions = prepareQuestions(wrongAnswers, wrongAnswers.length);
    setQuizData(questions);
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setWrongAnswers([]);
    resetQuestionState();
  };

  const resetQuestionState = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  const handleAnswerSelect = (answer) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answer);
    const currentQuestion = quizData[currentQuestionIndex];
    const correct = answer === currentQuestion.correctAnswer;

    setIsCorrect(correct);

    if (correct) {
      setScore(s => s + 10 + (streak * 2));
      setStreak(s => s + 1);
    } else {
      setStreak(0);
      setWrongAnswers(prev => [...prev, currentQuestion]);
    }

    setTimeout(() => {
      handleNextQuestion();
    }, 700);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      resetQuestionState();
    } else {
      setGameState('result');
    }
  };

  const handleSpeak = (text, e) => {
    e?.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  // --- HIỆU ỨNG TỰ ĐỘNG PHÁT ÂM ---
  useEffect(() => {
    if (gameState === 'playing' && quizData[currentQuestionIndex]) {
      const word = quizData[currentQuestionIndex].word;
      const timer = setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        window.speechSynthesis.speak(utterance);
      }, 500); // Đợi 0.5s sau khi hiện câu hỏi mới đọc
      return () => clearTimeout(timer);
    }
  }, [currentQuestionIndex, gameState, quizData]);

  // --- LOGIC AI (GEMINI) ---
  const callGemini = async (prompt) => {
    if (!userApiKey) {
      alert("Vui lòng nhập API Key trong phần Cài đặt để sử dụng tính năng AI!");
      setShowSettingsModal(true);
      return null;
    }

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${userApiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || "Lỗi kết nối");
      }

      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      alert(`Không thể kết nối với AI. Lỗi: ${error.message}. Hãy kiểm tra lại API Key.`);
      return null;
    }
  };

  const handleGenerateVocabulary = async () => {
    if (!topicInput.trim()) return;
    setIsGenerating(true);

    const prompt = `List 10 common English vocabulary words related to the topic "${topicInput}". 
    Format the response as a valid JSON array of objects. 
    Each object must have these keys: "word" (English word), "type" (short part of speech like (n), (v), (adj)), "meaning" (Vietnamese translation). 
    Do not use markdown code blocks, just return the raw JSON array.`;

    const result = await callGemini(prompt);

    if (result) {
      try {
        const cleanJson = result.replace(/```json/g, '').replace(/```/g, '').trim();
        const newWords = JSON.parse(cleanJson);

        if (Array.isArray(newWords)) {
          const currentWordsSet = new Set(dataSource.map(w => w.word.toLowerCase().trim()));
          const uniqueNewWords = newWords.filter(item => {
            const wordClean = item.word.toLowerCase().trim();
            return !currentWordsSet.has(wordClean);
          });

          const duplicateCount = newWords.length - uniqueNewWords.length;

          if (uniqueNewWords.length > 0) {
            setDataSource(prev => [...uniqueNewWords, ...prev]);
            setShowTopicModal(false);
            setTopicInput('');
            alert(`Thêm thành công ${uniqueNewWords.length} từ mới! \n(${duplicateCount} từ đã tồn tại và bị bỏ qua)`);
          } else {
            alert("Tất cả các từ vựng này đã có trong danh sách rồi!");
            setShowTopicModal(false);
          }
        }
      } catch (e) {
        alert("AI trả về dữ liệu lỗi. Vui lòng thử lại chủ đề khác.");
      }
    }
    setIsGenerating(false);
  };

  const handleGenerateStory = async () => {
    if (wrongAnswers.length === 0) return;
    setIsGenerating(true);

    const wordsList = wrongAnswers.map(w => w.word).join(", ");
    const prompt = `Write a short, funny story (max 100 words) in English that uses all of these words: ${wordsList}. 
    Then provide a Vietnamese translation of the story. 
    Format:
    [English Story]
    
    [Vietnamese Translation]`;

    const result = await callGemini(prompt);
    if (result) setGeneratedStory(result);
    setIsGenerating(false);
  };

  const handleExplainWord = async (wordItem) => {
    setIsGenerating(true);
    setExplainData(null);
    setShowExplainModal(true);

    const prompt = `Explain the English word "${wordItem.word}" (${wordItem.type}, meaning: ${wordItem.meaning}) for a Vietnamese learner.
    Provide the response in this exact format (Vietnamese):
    - **Định nghĩa:** (Definition in Vietnamese)
    - **Ví dụ:** (2 English sentences with Vietnamese translation)
    - **Từ liên quan:** (Synonyms/Antonyms)
    - **Mẹo nhớ:** (A fun mnemonic or tip to remember this word)`;

    const result = await callGemini(prompt);
    if (result) setExplainData(result);
    setIsGenerating(false);
  };

  const handleStartPractice = () => {
    const randomWord = dataSource[Math.floor(Math.random() * dataSource.length)];
    setPracticeWord(randomWord);
    setPracticeInput('');
    setPracticeFeedback(null);
    setShowPracticeModal(true);
  };

  const handleCheckSentence = async () => {
    if (!practiceInput.trim()) return;
    setIsGenerating(true);

    const prompt = `I am learning English. I wrote a sentence using the word "${practiceWord.word}": "${practiceInput}".
    Please check my sentence. 
    1. Is it grammatically correct? (Yes/No)
    2. If no, correct it.
    3. Explain why in Vietnamese.
    4. Give a suggestion to make it more natural (if needed).`;

    const result = await callGemini(prompt);
    if (result) setPracticeFeedback(result);
    setIsGenerating(false);
  };

  // --- RENDER GIAO DIỆN ---

  useEffect(() => {
    // Auto-check on mount to fix potential HMR/State staleness
    checkForUpdates(false);
  }, []);

  const renderSettingsModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
            <Settings className="w-6 h-6 text-slate-500" />
            Cài đặt
          </h3>
          <button onClick={() => setShowSettingsModal(false)} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">Google Gemini API Key</label>
          <div className="relative">
            <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type={HARDCODED_API_KEY ? "text" : "password"}
              value={userApiKey}
              onChange={(e) => !HARDCODED_API_KEY && setUserApiKey(e.target.value)}
              disabled={!!HARDCODED_API_KEY}
              placeholder="Dán key bắt đầu bằng AIza..."
              className={`w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-sm ${HARDCODED_API_KEY ? 'bg-slate-100 text-slate-500' : ''}`}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {HARDCODED_API_KEY
              ? "Key đã được dán trong code. Để thay đổi, vui lòng sửa file code."
              : "Key được lưu trên trình duyệt của bạn."}
          </p>
        </div>

        <div className="mb-4">
          <button
            onClick={checkForUpdates}
            className="w-full bg-blue-100 text-blue-700 hover:bg-blue-200 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Kiểm tra & Cập nhật từ vựng gốc
          </button>
        </div>

        <button
          onClick={() => setShowSettingsModal(false)}
          className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-all"
        >
          Lưu & Đóng
        </button>

        <div className="mt-6 pt-4 border-t border-slate-100">
          <button
            onClick={resetToDefault}
            className="w-full text-red-500 hover:bg-red-50 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Xóa dữ liệu & Reset App
          </button>
        </div>
      </div>
    </div>
  );

  const renderTopicModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl animate-in zoom-in-95">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-500" />
            Thêm chủ đề AI
          </h3>
          <button onClick={() => setShowTopicModal(false)} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>
        <p className="text-sm text-slate-500 mb-4">Nhập chủ đề bạn muốn học (VD: Bóng đá, IT, Nấu ăn...), AI sẽ tạo bộ từ vựng cho bạn.</p>
        <input
          type="text"
          value={topicInput}
          onChange={(e) => setTopicInput(e.target.value)}
          placeholder="Nhập chủ đề..."
          className="w-full border border-slate-200 rounded-xl p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={handleGenerateVocabulary}
          disabled={isGenerating || !topicInput.trim()}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 hover:shadow-lg transition-all"
        >
          {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          {isGenerating ? "Đang tạo..." : "Tạo từ vựng ngay"}
        </button>
      </div>
    </div>
  );

  const renderExplainModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
          <h3 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-purple-500" />
            Giải thích sâu (AI)
          </h3>
          <button onClick={() => setShowExplainModal(false)} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {isGenerating ? (
          <div className="flex flex-col items-center justify-center py-10">
            <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-3" />
            <p className="text-slate-500">Đang phân tích từ vựng...</p>
          </div>
        ) : explainData ? (
          <div className="text-slate-700 whitespace-pre-wrap leading-relaxed">
            {explainData}
          </div>
        ) : (
          <p className="text-red-500">Có lỗi xảy ra.</p>
        )}
      </div>
    </div>
  );

  const renderPracticeModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-green-500" />
            Luyện viết câu
          </h3>
          <button onClick={() => setShowPracticeModal(false)} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="bg-indigo-50 p-4 rounded-xl mb-4 text-center">
          <p className="text-slate-500 text-sm mb-1">Hãy đặt một câu tiếng Anh với từ:</p>
          <h2 className="text-3xl font-bold text-indigo-700">{practiceWord?.word}</h2>
          <p className="text-indigo-500 text-sm italic">{practiceWord?.meaning}</p>
        </div>

        <textarea
          value={practiceInput}
          onChange={(e) => setPracticeInput(e.target.value)}
          placeholder="Viết câu của bạn vào đây..."
          className="w-full border border-slate-200 rounded-xl p-3 mb-4 h-24 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        />

        <button
          onClick={handleCheckSentence}
          disabled={isGenerating || !practiceInput.trim()}
          className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 hover:bg-indigo-700 transition-all mb-4"
        >
          {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          Kiểm tra ngay
        </button>

        {practiceFeedback && (
          <div className="bg-green-50 border border-green-100 p-4 rounded-xl text-slate-700 text-sm whitespace-pre-wrap animate-in slide-in-from-bottom-2">
            <h4 className="font-bold text-green-700 mb-2 flex items-center gap-2">
              <Check className="w-4 h-4" /> Kết quả phân tích:
            </h4>
            {practiceFeedback}
          </div>
        )}

        <div className="mt-4 text-center">
          <button onClick={handleStartPractice} className="text-indigo-600 text-sm hover:underline font-medium">
            Thử từ khác &rarr;
          </button>
        </div>
      </div>
    </div>
  );

  const renderVocabModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl p-6 w-full max-w-2xl shadow-2xl h-[80vh] flex flex-col">
        <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-100">
          <h3 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
            <List className="w-6 h-6 text-indigo-600" />
            Danh sách từ vựng ({dataSource.length} từ)
          </h3>
          <button onClick={() => setShowVocabModal(false)} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pr-2">
          <div className="grid gap-2">
            {dataSource.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 hover:bg-indigo-50 rounded-xl transition-colors border border-slate-100">
                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => handleSpeak(item.word, e)}
                    className="p-2 bg-white rounded-full text-indigo-500 hover:text-indigo-700 shadow-sm"
                    title="Nghe phát âm"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <div>
                    <span className="font-bold text-slate-800 text-lg">{item.word}</span>
                    <span className="text-slate-400 text-sm italic ml-2">{item.type}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-600 font-medium text-right mr-2 hidden sm:block">
                    {item.meaning}
                  </span>
                  <button
                    onClick={() => handleExplainWord(item)}
                    className="p-2 bg-purple-100 text-purple-600 rounded-full hover:bg-purple-200 transition-colors"
                    title="Giải thích sâu bằng AI"
                  >
                    <Wand2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // --- MÀN HÌNH CHÍNH ---
  if (gameState === 'start') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans relative">
        {showTopicModal && renderTopicModal()}
        {showSettingsModal && renderSettingsModal()}
        {showVocabModal && renderVocabModal()}
        {showPracticeModal && renderPracticeModal()}
        {showExplainModal && renderExplainModal()}

        <button
          onClick={() => setShowSettingsModal(true)}
          className="absolute top-4 right-4 p-3 bg-white rounded-full text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors shadow-sm"
          title="Cài đặt API Key"
        >
          <Settings className="w-6 h-6" />
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full text-center">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-10 h-10 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">English Master</h1>
          <p className="text-slate-500 mb-6 text-lg">Kho từ vựng hiện tại: <span className="font-bold text-indigo-600">{dataSource.length}</span> từ</p>

          <div className="space-y-3 max-w-md mx-auto">
            <button
              onClick={startGame}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-indigo-200 text-lg mb-2"
            >
              Bắt đầu Quiz
            </button>

            <button
              onClick={() => {
                if (!userApiKey) {
                  alert("Bạn cần nhập API Key trước!");
                  setShowSettingsModal(true);
                } else {
                  handleStartPractice();
                }
              }}
              className="w-full bg-white border-2 border-green-100 hover:border-green-300 text-green-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all mb-2"
            >
              <Edit3 className="w-5 h-5" />
              Luyện viết câu (AI)
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  if (!userApiKey) {
                    alert("Bạn cần nhập API Key trước!");
                    setShowSettingsModal(true);
                  } else {
                    setShowTopicModal(true);
                  }
                }}
                className="bg-white border-2 border-indigo-100 hover:border-indigo-300 text-indigo-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all"
              >
                <Plus className="w-5 h-5" />
                Thêm chủ đề AI
              </button>

              <button
                onClick={() => setShowVocabModal(true)}
                className="bg-white border-2 border-slate-100 hover:border-slate-300 text-slate-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all"
              >
                <List className="w-5 h-5" />
                Danh sách từ vựng
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- MÀN HÌNH KẾT QUẢ ---
  if (gameState === 'result') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full text-center my-4 relative">

          <button
            onClick={() => setGameState('start')}
            className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition-colors"
            title="Về trang chủ"
          >
            <Home className="w-6 h-6" />
          </button>

          <div className="w-24 h-24 mx-auto mb-6 relative">
            <div className={`absolute inset-0 rounded-full animate-pulse ${wrongAnswers.length === 0 ? 'bg-yellow-100' : 'bg-slate-100'}`}></div>
            <Trophy className={`w-12 h-12 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${wrongAnswers.length === 0 ? 'text-yellow-500' : 'text-slate-400'}`} />
          </div>

          <h2 className="text-3xl font-bold text-slate-800 mb-2">
            {wrongAnswers.length === 0 ? "Xuất sắc!" : "Hoàn thành!"}
          </h2>
          <p className="text-slate-500 mb-6 text-lg">
            {wrongAnswers.length === 0
              ? "Bạn đã trả lời đúng tất cả!"
              : `Bạn làm sai ${wrongAnswers.length} câu.`}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-6 max-w-md mx-auto">
            <div className="bg-slate-50 p-4 rounded-xl">
              <p className="text-sm text-slate-500 mb-1">Điểm số</p>
              <p className="text-3xl font-bold text-indigo-600">{score}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl">
              <p className="text-sm text-slate-500 mb-1">Độ chính xác</p>
              <p className="text-3xl font-bold text-indigo-600">
                {Math.round(((quizData.length - wrongAnswers.length) / quizData.length) * 100)}%
              </p>
            </div>
          </div>

          {generatedStory && (
            <div className="bg-indigo-50 p-6 rounded-xl text-left mb-6 animate-in slide-in-from-bottom-5">
              <h4 className="font-bold text-indigo-800 flex items-center gap-2 mb-2 text-lg">
                <Sparkles className="w-5 h-5" /> Câu chuyện ghi nhớ:
              </h4>
              <div className="text-base text-slate-700 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                {generatedStory}
              </div>
            </div>
          )}

          <div className="space-y-4 max-w-md mx-auto">
            {wrongAnswers.length > 0 && !generatedStory && (
              <button
                onClick={handleGenerateStory}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-200 text-lg"
              >
                {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                Tạo câu chuyện ghi nhớ (AI)
              </button>
            )}

            {wrongAnswers.length > 0 && (
              <button
                onClick={startReviewMistakes}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-200 text-lg"
              >
                <RotateCcw className="w-5 h-5" />
                Ôn lại {wrongAnswers.length} câu sai
              </button>
            )}

            <button
              onClick={startGame}
              className={`w-full font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all text-lg ${wrongAnswers.length > 0 ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200'}`}
            >
              <RefreshCw className="w-5 h-5" />
              Chơi ván mới
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- MÀN HÌNH CHƠI GAME ---
  const currentQuestion = quizData[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans">
      {showSettingsModal && renderSettingsModal()}
      <div className="max-w-2xl w-full">
        <div className="flex justify-between items-center mb-6 px-2">
          <button
            onClick={() => setGameState('start')}
            className="p-3 bg-white rounded-full text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors shadow-sm"
            title="Về trang chủ"
          >
            <Home className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-2">
            <div className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-base font-bold">
              Câu {currentQuestionIndex + 1}/{quizData.length}
            </div>
          </div>
          <div className="flex items-center gap-4">
            {streak > 1 && (
              <div className="flex items-center gap-1 text-orange-500 font-bold animate-bounce text-lg">
                <Star className="w-5 h-5 fill-current" />
                <span>x{streak}</span>
              </div>
            )}
            <div className="text-slate-600 font-bold text-xl">
              {score}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden relative">
          <div className="absolute top-0 left-0 h-1 bg-slate-100 w-full">
            <div
              className="h-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${((currentQuestionIndex) / quizData.length) * 100}%` }}
            ></div>
          </div>

          <div className="bg-indigo-600 p-12 text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-[-20%] left-[-20%] w-40 h-40 bg-white rounded-full"></div>
              <div className="absolute bottom-[-20%] right-[-20%] w-40 h-40 bg-white rounded-full"></div>
            </div>

            <div className="relative z-10 flex items-center justify-center gap-3 mb-4">
              <h2 className="text-5xl font-bold text-white">
                {currentQuestion.word}
              </h2>
              <button
                onClick={(e) => handleSpeak(currentQuestion.word, e)}
                className="p-3 bg-white/20 hover:bg-white/30 rounded-full text-white transition-all transform hover:scale-110"
                title="Nghe phát âm"
              >
                <Volume2 className="w-8 h-8" />
              </button>
            </div>

            <div className="relative z-10 inline-block bg-indigo-800 text-indigo-200 px-4 py-1.5 rounded-full text-base font-medium mb-2">
              {currentQuestion.type}
            </div>

            <p className="text-indigo-200 text-base relative z-10 block mt-2">Chọn nghĩa đúng</p>
          </div>

          <div className="p-6 grid gap-4">
            {currentQuestion.options.map((option, index) => {
              let buttonStyle = "bg-slate-50 hover:bg-indigo-50 border-2 border-slate-100 text-slate-700 shadow-sm";
              let icon = null;

              if (selectedAnswer !== null) {
                if (option === currentQuestion.correctAnswer) {
                  buttonStyle = "bg-green-100 border-green-500 text-green-700";
                  icon = <Check className="w-6 h-6" />;
                } else if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
                  buttonStyle = "bg-red-100 border-red-500 text-red-700";
                  icon = <X className="w-6 h-6" />;
                } else {
                  buttonStyle = "bg-slate-50 border-slate-100 text-slate-400 opacity-50";
                }
              }

              return (
                <button
                  key={index}
                  disabled={selectedAnswer !== null}
                  onClick={() => handleAnswerSelect(option)}
                  className={`w-full p-5 rounded-xl font-medium text-left transition-all duration-200 flex justify-between items-center ${buttonStyle}`}
                >
                  <span className="flex-1 text-xl">{option}</span>
                  {icon}
                </button>
              );
            })}
          </div>

          <div className="h-6 bg-white"></div>
        </div>
      </div>
    </div>
  );
}