import { useState } from "react";
import "./App.css";
import questions from "./data/questions";
import mochiImg from "./assets/mozzi.png";
import breadImg from "./assets/bread.png";
import jellyImg from "./assets/jelly.png";
import stoneImg from "./assets/stone.png";
import dumplingImg from "./assets/dumpling.png";
import randomImg from "./assets/random.png";

function App() {
  
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [scores, setScores] = useState({
    MOCHI: 0,
    BREAD: 0,
    JELLY: 0,
    STONE: 0,
    DUMPLING: 0,
    RANDOM: 0
  });

  const [finished, setFinished] = useState(false);

  const getResult = () => {

    let maxType = "MOCHI";
    let maxScore = scores.MOCHI;
  
    Object.entries(scores).forEach(([type, score]) => {
  
      if (score > maxScore) {
        maxType = type;
        maxScore = score;
      }
  
    });
  
    return maxType;
  };

  const results = {
    MOCHI: {
      title: "🍡 모찌형",
      description: "촉감이 최우선. 말랑한 것을 계속 만지고 싶은 타입.",
      recommends: [
        "모찌 말랑이",
        "우유 스퀴시",
        "저반발 말랑이"
      ]
    },
  
    BREAD: {
      title: "🍞 찐빵형",
      description: "귀여움과 폭신함을 중요하게 생각하는 타입.",
      recommends: [
        "식빵 스퀴시",
        "고양이 말랑이",
        "대형 베이커리 스퀴시"
      ]
    },
  
    JELLY: {
      title: "🫠 젤리형",
      description: "새로운 촉감과 신기한 경험을 좋아하는 타입.",
      recommends: [
        "젤리 스퀴시",
        "슬라임볼",
        "점착형 말랑이"
      ]
    },
  
    STONE: {
      title: "🪨 돌멩이형",
      description: "의외로 단단한 압박감에서 만족감을 느끼는 타입.",
      recommends: [
        "왁뿌볼",
        "탄성볼",
        "고밀도 스퀴시"
      ]
    },
  
    DUMPLING: {
      title: "🥟 냉동만두형",
      description: "말랑이를 좋아하는 게 아니라 구매하는 순간을 좋아하는 타입.",
      recommends: [
        "천원샵 말랑이",
        "미니 스퀴시",
        "랜덤팩 금지"
      ]
    },
  
    RANDOM: {
      title: "🎰 랜덤박스형",
      description: "촉감보다 '뭐가 나올까?'를 더 중요하게 생각하는 타입.",
      recommends: [
        "랜덤팩",
        "한정판 시리즈",
        "수집형 말랑이"
      ]
    }
  };

  const typeImages = {
    MOCHI: mochiImg,
    BREAD: breadImg,
    JELLY: jellyImg,
    STONE: stoneImg,
    DUMPLING: dumplingImg,
    RANDOM: randomImg
  };

  if (!started) {
    return (
      <div className="container">
  
        <div className="badge">
          ✨ 무료 성격 테스트
        </div>
  
        <h1 className="main-title">
          말랑이 유형 테스트
        </h1>
  
        <p className="subtitle">
          당신에게 맞는 운명의 말랑이를 찾아드립니다
        </p>
  
        <div className="hero-image">
          ❓
        </div>
  
        <div className="stats">
  
          <div className="stat-card">
            <h2>10문제</h2>
            <p>테스트 문항</p>
          </div>
  
          <div className="stat-card">
            <h2>6가지</h2>
            <p>말랑이 유형</p>
          </div>
  
        </div>
  
        <button
          className="start-button"
          onClick={() => setStarted(true)}
        >
          테스트 시작 →
        </button>
  
        <p className="footer-text">
          약 2분 소요 · 솔직하게 답할수록 정확해요 😊
        </p>
  
      </div>
    );
  }

  if (finished) {

    const result = getResult();
  
    return (
      <div className="container">
    
        <div className="result-card">
    
          <div className="badge">
            당신의 말랑이 유형
          </div>
    
          <div className="result-image">
            <img
              src={typeImages[result]}
              alt={results[result].title}
            />
          </div>
    
          <h1>
            {results[result].title}
          </h1>
    
          <p className="result-description">
            {results[result].description}
          </p>
    
          <div className="tags">
            <span>#말랑이</span>
            <span>#촉감</span>
            <span>#성격테스트</span>
          </div>
    
        </div>
    
        <h2 className="recommend-title">
          🎁 추천 말랑이 TOP 3
        </h2>
    
        {results[result].recommends.map((item, index) => (
          <div
            key={index}
            className="recommend-card"
          >
            <div className="recommend-rank">
              {index + 1}위
            </div>
    
            <div>
              <strong>{item}</strong>
            </div>
          </div>
        ))}
    
        <button
          className="start-button"
          onClick={() => window.location.reload()}
        >
          다시하기
        </button>
    
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="container">

    <div className="progress-header">

      <span>진행률</span>

      <span>
        {currentQuestion + 1} / {questions.length}
      </span>

    </div>

    <div className="progress-bar">

      <div
        className="progress-fill"
        style={{
          width: `${
            ((currentQuestion + 1) / questions.length) * 100
          }%`
        }}
      />

    </div>

      <div className="question-card">

        <div className="question-icon">
          {question.icon}
        </div>

        <h2>
          {question.question}
        </h2>

      </div>

      {question.answers.map((answer, index) => (
        <button
          className="answer-button"
          key={index}

          onClick={() => {

            const newScores = {
              ...scores,
              [answer.type]: scores[answer.type] + 1
            };
          
            setScores(newScores);
          
            if (currentQuestion < questions.length - 1) {
              setCurrentQuestion(currentQuestion + 1);
            } else {
              setFinished(true);
            }
          
          }}
        >
          {answer.text}
        </button>
      ))}

    </div>
  );
}

export default App;