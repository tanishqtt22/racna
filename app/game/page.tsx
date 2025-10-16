'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, X, Trophy, RotateCcw, Star, Brain, Target } from 'lucide-react'

export default function GamePage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [gameState, setGameState] = useState<'playing' | 'finished' | 'start'>('start')
  const [showResult, setShowResult] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)
  const [userAnswers, setUserAnswers] = useState<number[]>([])

  const questions = [
    {
      question: "What is the minimum age requirement to join Rotaract?",
      options: ["16 years", "18 years", "21 years", "25 years"],
      correct: 1,
      explanation: "Rotaract is open to all people aged 18 and older, making it accessible to young adults and professionals."
    },
    {
      question: "What does the word 'Rotaract' stand for?",
      options: ["Rotary Action", "Rotary in Action", "Rotary Active", "Rotary International Action Community Together"],
      correct: 1,
      explanation: "Rotaract stands for 'Rotary in Action' - representing young people taking action in their communities."
    },
    {
      question: "How many Areas of Focus does Rotary International have?",
      options: ["5", "6", "7", "8"],
      correct: 2,
      explanation: "Rotary has 7 Areas of Focus: Peace & Conflict Prevention/Resolution, Disease Prevention & Treatment, Water & Sanitation, Maternal & Child Health, Basic Education & Literacy, Economic & Community Development, and Supporting the Environment."
    },
    {
      question: "What is Rotary's motto?",
      options: ["Service Above Self", "One Profits Most Who Serves Best", "Service Before Self", "Serve to Change Lives"],
      correct: 0,
      explanation: "'Service Above Self' is Rotary's official motto, emphasizing the importance of putting service to others before personal interests."
    },
    {
      question: "When was Rotary International founded?",
      options: ["1905", "1910", "1915", "1920"],
      correct: 0,
      explanation: "Rotary was founded in 1905 in Chicago by Paul Harris and three friends, making it one of the world's oldest service organizations."
    },
    {
      question: "What are the Four-Way Test criteria?",
      options: [
        "Truth, Fairness, Goodwill, Benefits",
        "Honesty, Integrity, Service, Fellowship", 
        "Is it the Truth? Is it Fair? Will it build Goodwill? Will it be Beneficial?",
        "Service, Fellowship, Leadership, Community"
      ],
      correct: 2,
      explanation: "The Four-Way Test asks: Is it the TRUTH? Is it FAIR to all concerned? Will it build GOODWILL and BETTER FRIENDSHIPS? Will it be BENEFICIAL to all concerned?"
    },
    {
      question: "What is the maximum age limit for Rotaract membership?",
      options: ["There is no maximum age limit", "30 years", "35 years", "40 years"],
      correct: 0,
      explanation: "There is no maximum age limit for Rotaract membership, allowing people to continue serving regardless of age."
    },
    {
      question: "What does RYLA stand for?",
      options: ["Rotary Youth Leadership Awards", "Rotary Youth Leadership Academy", "Rotary Young Leaders Assembly", "Rotary Youth Learning Activities"],
      correct: 0,
      explanation: "RYLA stands for Rotary Youth Leadership Awards - a leadership development program for young people."
    },
    {
      question: "Which of these is NOT one of Rotary's core values?",
      options: ["Integrity", "Leadership", "Competition", "Service"],
      correct: 2,
      explanation: "Rotary's core values are Service, Fellowship, Diversity, Integrity, and Leadership. Competition is not a core value as Rotary emphasizes collaboration."
    },
    {
      question: "What is the name of Rotary's global campaign to eradicate polio?",
      options: ["End Polio Now", "PolioPlus", "Polio Eradication Initiative", "Stop Polio Campaign"],
      correct: 1,
      explanation: "PolioPlus is Rotary's flagship program working to eradicate polio worldwide, launched in 1985."
    }
  ]

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
    } else if (timeLeft === 0 && gameState === 'playing') {
      handleNextQuestion()
    }
    return () => clearTimeout(timer)
  }, [timeLeft, gameState])

  const startGame = () => {
    setGameState('playing')
    setCurrentQuestionIndex(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setTimeLeft(30)
    setUserAnswers([])
  }

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(answerIndex)
    setShowResult(true)
    
    const newAnswers = [...userAnswers]
    newAnswers[currentQuestionIndex] = answerIndex
    setUserAnswers(newAnswers)

    if (answerIndex === questions[currentQuestionIndex].correct) {
      setScore(score + 1)
    }

    setTimeout(() => {
      handleNextQuestion()
    }, 3000)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
      setShowResult(false)
      setTimeLeft(30)
    } else {
      setGameState('finished')
    }
  }

  const resetGame = () => {
    setGameState('start')
  }

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100
    if (percentage >= 90) return { message: "Excellent! You're a Rotaract expert!", icon: Trophy, color: "text-yellow-500" }
    if (percentage >= 70) return { message: "Great job! You know Rotaract well!", icon: Star, color: "text-green-500" }
    if (percentage >= 50) return { message: "Good effort! Keep learning about Rotaract!", icon: Target, color: "text-blue-500" }
    return { message: "Keep studying! There's always more to learn!", icon: Brain, color: "text-purple-500" }
  }

  if (gameState === 'start') {
    return (
      <div className="pt-20">
        <section className="section-padding bg-gradient-to-br from-primary-50 to-white min-h-screen flex items-center">
          <div className="container-width">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-2xl mx-auto"
            >
              <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <Brain className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
                Rotaract <span className="text-primary-600">Knowledge</span> Quiz
              </h1>
              <p className="text-lg text-secondary-700 mb-8 leading-relaxed">
                Test your knowledge about Rotaract, Rotary International, and our core values. 
                Learn interesting facts while having fun!
              </p>
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-secondary-900 mb-4">Game Rules:</h3>
                <ul className="text-left text-secondary-700 space-y-2">
                  <li>• 10 multiple choice questions</li>
                  <li>• 30 seconds per question</li>
                  <li>• Click on your answer to submit</li>
                  <li>• Learn something new with each explanation!</li>
                </ul>
              </div>
              <button
                onClick={startGame}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Quiz
              </button>
            </motion.div>
          </div>
        </section>
      </div>
    )
  }

  if (gameState === 'finished') {
    const scoreData = getScoreMessage()
    const ScoreIcon = scoreData.icon

    return (
      <div className="pt-20">
        <section className="section-padding bg-gradient-to-br from-primary-50 to-white min-h-screen flex items-center">
          <div className="container-width">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-2xl mx-auto"
            >
              <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 ${
                score >= 7 ? 'bg-green-100' : score >= 5 ? 'bg-yellow-100' : 'bg-blue-100'
              }`}>
                <ScoreIcon className={`w-12 h-12 ${scoreData.color}`} />
              </div>
              
              <h1 className="text-4xl font-bold text-secondary-900 mb-4">
                Quiz Complete!
              </h1>
              
              <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                <div className="text-6xl font-bold text-primary-600 mb-2">
                  {score}/{questions.length}
                </div>
                <p className="text-xl text-secondary-700 mb-4">
                  {Math.round((score / questions.length) * 100)}% Correct
                </p>
                <p className={`text-lg font-semibold ${scoreData.color}`}>
                  {scoreData.message}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={resetGame}
                  className="btn-primary flex items-center justify-center"
                >
                  <RotateCcw className="mr-2 w-5 h-5" />
                  Play Again
                </button>
                <button
                  onClick={() => window.location.href = '/about'}
                  className="btn-secondary"
                >
                  Learn More About Rotaract
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-to-br from-primary-50 to-white min-h-screen">
        <div className="container-width">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-secondary-700">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
              <span className={`text-sm font-medium ${timeLeft <= 10 ? 'text-red-600' : 'text-secondary-700'}`}>
                Time: {timeLeft}s
              </span>
            </div>
            <div className="w-full bg-secondary-200 rounded-full h-2">
              <motion.div
                className="bg-primary-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-secondary-900 mb-8">
                {currentQuestion.question}
              </h2>

              <div className="space-y-4">
                {currentQuestion.options.map((option, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={selectedAnswer !== null}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                      selectedAnswer === null
                        ? 'border-secondary-200 hover:border-primary-300 hover:bg-primary-50'
                        : selectedAnswer === index
                        ? index === currentQuestion.correct
                          ? 'border-green-500 bg-green-50 text-green-800'
                          : 'border-red-500 bg-red-50 text-red-800'
                        : index === currentQuestion.correct
                        ? 'border-green-500 bg-green-50 text-green-800'
                        : 'border-secondary-200 bg-secondary-50'
                    }`}
                    whileHover={selectedAnswer === null ? { scale: 1.02 } : {}}
                    whileTap={selectedAnswer === null ? { scale: 0.98 } : {}}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{option}</span>
                      {showResult && (
                        <div>
                          {index === currentQuestion.correct && (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          )}
                          {selectedAnswer === index && index !== currentQuestion.correct && (
                            <X className="w-5 h-5 text-red-600" />
                          )}
                        </div>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>

              <AnimatePresence>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg"
                  >
                    <h4 className="font-semibold text-blue-900 mb-2">
                      {selectedAnswer === currentQuestion.correct ? '✅ Correct!' : '❌ Not quite right'}
                    </h4>
                    <p className="text-blue-800 text-sm">
                      {currentQuestion.explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Score Display */}
            <div className="mt-8 text-center">
              <div className="inline-flex items-center space-x-4 text-secondary-700">
                <div className="flex items-center">
                  <Trophy className="w-5 h-5 text-primary-600 mr-2" />
                  <span>Score: {score}/{currentQuestionIndex + (selectedAnswer !== null ? 1 : 0)}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}