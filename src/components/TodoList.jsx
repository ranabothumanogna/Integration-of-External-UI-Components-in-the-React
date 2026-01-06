import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { Checkbox } from "../ui/checkbox"

export default function TodoList() {
  const [todo, setTodo] = useState("")

  return (
    <Card>
      <CardHeader>
        <CardTitle>Todo List</CardTitle>
      </CardHeader>
      <CardContent>
        <Input value={todo} onChange={(e) => setTodo(e.target.value)} />
        <Button>Add</Button>
      </CardContent>
    </Card>
  )
}
