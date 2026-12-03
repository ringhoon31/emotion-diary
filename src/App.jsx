import './App.css'
import { Routes, Route } from 'react-router-dom'
import Diary from './pages/Diary'
import Edit from './pages/Edit'
import Home from './pages/Home'
import New from './pages/New'
import NotFound from './pages/NotFound'
import { createContext, useEffect, useReducer, useRef, useState } from 'react'

export const DiaryStateContext = createContext()
export const DiaryDispatchContext = createContext()

const mockData = [
  {
    id: 1,
    createdDate: new Date("2026-12-03").getTime(),
    foodId: 1,
    content: '점심으로 비빔밥을 먹었다'
  },
  {
    id: 2,
    createdDate: new Date("2026-12-01").getTime(),
    foodId: 2,
    content: '친구와 저녁에 자장면을 먹었다'
  },
  {
    id: 3,
    createdDate: new Date("2026-11-07").getTime(),
    foodId: 3,
    content: '점심에 초밥이라니 너무 맛있다!'
  },
]

const reducer = (state, action) => {
  switch (action.type) {
    case "INIT":
      return action.data
    case "CREATE":
      return [action.data, ...state]
    case "UPDATE":
      return state.map((item) =>
        String(item.id) === String(action.data.id) ? action.data : item
      )
    case "DELETE":
      return state.filter(
        (item) => String(item.id) !== String(action.id)
      )
    default:
      return state
  }
}

function App() {
  const [data, dispatch] = useReducer(reducer, mockData)
  const idRef = useRef(3)
  const [isDataLoaded, setIsDataLoaded] = useState(false)

  useEffect(() => {
    dispatch({
      type: "INIT",
      data: mockData
    })
    setIsDataLoaded(true)
  }, [])

  const onCreate = (createdDate, foodId, content) => {
    dispatch({
      type: 'CREATE',
      data: {
        id: ++idRef.current,
        createdDate,
        foodId,
        content
      }
    })
  }

  const onUpdate = (id, createdDate, foodId, content) => {
    dispatch({
      type: "UPDATE",
      data: {
        id,
        createdDate,
        foodId,
        content
      }
    })
  }

  const onDelete = (id) => {
    dispatch({
      type: "DELETE",
      id
    })
  }

  if (!isDataLoaded) {
    return <div>데이터를 불러오는 중입니다.</div>
  }

  return (
    <DiaryStateContext.Provider value={data}>
      <DiaryDispatchContext.Provider value={{ onCreate, onUpdate, onDelete }}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/new' element={<New />} />
          <Route path='/edit/:id' element={<Edit />} />
          <Route path='/diary/:id' element={<Diary />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </DiaryDispatchContext.Provider>
    </DiaryStateContext.Provider>
  )
}

export default App
