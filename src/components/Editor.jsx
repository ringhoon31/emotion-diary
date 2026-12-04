import React, { useEffect, useState } from 'react'
import './Editor.css'
import Button from './Button'
import EmotionItem from './EmotionItem'
import { useNavigate } from 'react-router-dom'
import { foodList } from '../util/constants'
import { getStringDate } from '../util/getStringDate'

const Editor = ({ initData, onSubmit }) => {
  const nav = useNavigate()

  const [input, setInput] = useState({
    createdDate: new Date(),
    foodId: 3,
    content: ""
  })

  useEffect(() => {
    if (initData) {
      setInput({
        ...initData,
        createdDate: new Date(initData.createdDate)
      })
    }
  }, [initData])

  const onChangeInput = (e) => {
    let name = e.target.name;
    let value = e.target.value;

    if (name == 'createdDate') {
      value = new Date(value)
    }

    setInput({
      ...input,
      [name]: value
    })
  }

  const onSubmitButtonClick = () => {
    onSubmit(input)
  }

  return (
    <div className='Editor'>
      <section className="date-section">
        <h4>오늘의 날짜</h4>
        <input
          type="date"
          name='createdDate'
          value={getStringDate(input.createdDate)}
          onChange={onChangeInput}
        />
      </section>

      <section className="emotion-section">
        <h4>어떤 종류의 음식을 먹었나요?</h4>

        {foodList.map((item) => (
          <EmotionItem
            key={item.foodId} {...item}
            isSelected={item.foodId == input.foodId}
            onClick={() =>
              onChangeInput({
                target: {
                  name: 'foodId',
                  value: item.foodId
                }
              })
            }
          />
        ))}
      </section>

      <section className="content-section">
        <h4>오늘의 식사 기록</h4>
        <textarea
          name='content'
          value={input.content}
          onChange={onChangeInput}
        />
      </section>

      <section className="button-section">
        <Button
          text="취소하기"
          onClick={() => nav(-1)}
        />
        <Button
          text="작성완료"
          type="POSITIVE"
          onClick={onSubmitButtonClick}
        />
      </section>
    </div>
  )
}

export default Editor