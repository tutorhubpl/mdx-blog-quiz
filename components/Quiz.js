// components/Quiz.js
import React, { useState } from 'react';
import {
  Button,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
  Card,
  CardContent,
  Alert,
  Box,
} from '@mui/material';

export default function Quiz({ questions }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleAnswerChange = (questionIndex, answer) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: answer,
    });
    setIsSubmitted(false); // Resetuj stan "sprawdzenia" przy zmianie odpowiedzi
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const getAlert = (question, index) => {
    if (!isSubmitted) return null;

    const userAnswer = selectedAnswers[index];
    const isCorrect = userAnswer === question.poprawna_odpowiedz;

    return (
      <Alert severity={isCorrect ? 'success' : 'error'} sx={{ mt: 2 }}>
        {isCorrect ? 'Poprawna odpowiedź!' : `Błąd. Poprawna odpowiedź to: "${question.poprawna_odpowiedz}"`}
        <br />
        <strong>Wyjaśnienie:</strong> {question.wyjasnienie}
      </Alert>
    );
  };

  return (
    <Box sx={{ my: 4 }}>
      <Typography variant="h4" gutterBottom>
        Interaktywny Quiz
      </Typography>
      {questions.map((q, qIndex) => (
        <Card key={qIndex} sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" component="p" sx={{ mb: 2 }}>
              {qIndex + 1}. {q.pytanie}
            </Typography>
            <FormControl component="fieldset" fullWidth disabled={isSubmitted}>
              <RadioGroup
                value={selectedAnswers[qIndex] || ''}
                onChange={(e) => handleAnswerChange(qIndex, e.target.value)}
              >
                {q.odpowiedzi.map((odpowiedz, aIndex) => (
                  <FormControlLabel
                    key={aIndex}
                    value={odpowiedz}
                    control={<Radio />}
                    label={odpowiedz}
                  />
                ))}
              </RadioGroup>
            </FormControl>
            {getAlert(q, qIndex)}
          </CardContent>
        </Card>
      ))}
      {!isSubmitted && (
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={handleSubmit}
          disabled={Object.keys(selectedAnswers).length !== questions.length}
        >
          Sprawdź odpowiedzi
        </Button>
      )}
    </Box>
  );
}