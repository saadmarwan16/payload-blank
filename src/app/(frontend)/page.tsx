import { getPayload } from 'payload'
import React, { FunctionComponent } from 'react'

import config from '@/payload.config'
import './styles.css'
import { LivePreviewListener } from './LivePreviewListener'

interface HomePageProps {
  searchParams: Promise<{ preview?: string }>
}

const HomePage: FunctionComponent<HomePageProps> = async ({ searchParams }) => {
  const resolvedSearchParams = await searchParams
  const draft = !!resolvedSearchParams['preview']
  const payload = await getPayload({ config })
  const todos = await payload.find({
    collection: 'todos',
    pagination: false,
    draft,
  })

  return (
    <>
      {/* <LivePreviewListener /> */}
      {draft && <LivePreviewListener />}
      <div className="home">
        <h1>Welcome to Payload Blank</h1>

        <div className="todos-container">
          {todos.docs.map((todo) => (
            <div key={todo.id} className="todo-item">
              <div className="todo-item-title">
                <input type="checkbox" checked={!!todo.completed} />
                <p>{todo.title}</p>
              </div>
              <small className="todo-item-date">{todo.createdAt}</small>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default HomePage
