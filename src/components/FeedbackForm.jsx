import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card"
import { Input } from "../ui/input"
import { Textarea } from "../ui/textarea"
import { Button } from "../ui/button"

export default function FeedbackForm() {
  const [form, setForm] = useState({ name: "", email: "", feedback: "" })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Feedback Form</CardTitle>
      </CardHeader>
      <CardContent>
        <Input placeholder="Name" />
        <Input placeholder="Email" />
        <Textarea placeholder="Feedback" />
        <Button>Submit</Button>
      </CardContent>
    </Card>
  )
}
