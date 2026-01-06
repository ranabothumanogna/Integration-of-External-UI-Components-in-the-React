import { Card, CardHeader, CardTitle, CardContent } from "../ui/card"
import { Button } from "../ui/button"

export default function ImageSlideshow() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Image Slideshow</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Previous</Button>
        <Button>Next</Button>
      </CardContent>
    </Card>
  )
}
