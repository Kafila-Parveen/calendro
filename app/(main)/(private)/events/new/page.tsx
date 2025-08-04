// This code defines a React component called `NewEventPage`, 
// which renders a page for creating a new event. 

import EventForm from "@/components/forms/EventForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewEventPage(){
    return (
        <Card className="max-w-md mx-auto border-8 border-blue-200 shadow-2xl shadow-accent-foreground">
          
          <CardHeader>
            <CardTitle>New Event</CardTitle>
          </CardHeader>
    
          
          <CardContent>
            <EventForm />
          </CardContent>
        </Card>
      )
}