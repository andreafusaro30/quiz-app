
/*
CORRECT ANSWERS:
Q1:  2    "Both Web and Game Design"
Q2: [1,2] "Black" & "Gold"
Q3: 0     "True"
Q4: 1     "Knightro"
Q5: 1     "False"
*/

import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text, Button, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


const Stack = createNativeStackNavigator();


const questionData = [
    {
        prompt: "Which of the following is a track in UCF Digital Media BA?",
        type: "multiple-choice",
        choices: [
            "Web Design", 
            "Game Design", 
            "Both Web and Game Design", 
            "None of these choices"
        ],
        correct: 2
    },
    {
        prompt: "Which of the following are UCF's school colors? Select all that apply: ",
        type: "multiple-answer",
        choices:[
            "Green",
            "Black",
            "Gold",
            "Blue"
        ],
        correct: [1,2]
    },
    {
        prompt: "True or False: UCF is located in Orlando, Fl.",
        type: "true-false",
        choices: [
            "True",
            "False"
        ],
        correct: 0
    },
    {
        prompt: "Who is UCF's current and main mascot?",
        type: "multiple-choice",
        choices:[
            "Citronaut",
            "Knightro",
            "Puff the Dragon",
            "Mike the Tiger"
        ],
        correct: 1
    },
    {
        prompt: "True or False: UCF's current president is Dr. John E. Hays.",
        type: "true-false",
        choices: [
            "true",
            "false"
        ],
        correct: 1
    }  
];

export function Question({ navigation, route }){
    const { data, index, answers } = route.params;
    const question = data[index];

    const [selected, setSelected] = useState(
        question.type === "multiple-answer" ? [] : null
    );

    const handleSelect = (i) =>{
        if(question.type === "multiple-answer") {
            const current = selected || [];

            if(current.includes(i)){
                setSelected(current.filter(x => x !== i));
            } else{
                setSelected([...current, i]);
            }
        }else{
            setSelected(i);
        }
    };
    

    const next = () => {
        const updateAnswers = [...answers];
        updateAnswers[index] = selected;

        if (index + 1 < data.length){
            navigation.push("Question",{
                data,
                index: index + 1,
                answers: updateAnswers
            });
        }else {
            navigation.navigate("Summary", {
                data,
                answers: updateAnswers
            });
        }
    };

    return(
        <View style={styles.container}>
            <Text style={styles.prompt}>{question.prompt}</Text>

            {question.choices.map((choice, i)=>{
                const isSelected = 
                question.type === "multiple-answer" 
                ? (selected || []).includes(i) : selected ===i;

            return (
                <TouchableOpacity
                key={i}
                onPress={() => handleSelect(i)}
                style={[styles.buttonChoice, isSelected && styles.selectedChoice]}>
                
                <Text style={styles.choiceText}>{choice}</Text>
               </TouchableOpacity>
            );

    })}
            <Button title="Next Question" onPress={next} />
        </View>
    );
}


export function Summary({ route }) {
    const { data, answers } = route.params;

    let score = 0;

    return(
        <ScrollView contentContainerStyle={styles.sumContainer}>
            <Text style={styles.sumTitle}> Summary </Text>

            <Text style={styles.score}> Score: {score} / {data.length} </Text>

            {data.map((q, i) => {
                const userInput = answers[i];
                let correct = false;

                if (Array.isArray(q.correct)) {
                    correct = 
                        Array.isArray(userInput) &&
                        q.correct.length === userInput.length &&
                        q.correct.every(v => userInput.includes(v));
                }else{
                    correct = userInput === q.correct;
                }
                if (correct)
                    score++;

                return(
                    <View key={i} style={styles.questionBlock}>
                        <Text style={styles.prompt}>{q.prompt}</Text>

                        {q.choices.map((choice, idx)=> {
                            const isCorrect = Array.isArray(q.correct)
                            ? q.correct.includes(idx):q.correct === idx;

                            const isSelected = Array.isArray(userInput)
                            ? userInput.includes(idx) : userInput === idx;

                            let style = {};

                            if(isSelected && !isCorrect){
                                style = styles.incorrect;
                            } else if (isCorrect){
                                style = styles.correct;
                            }
                            return (
                                <Text key={idx} style={style}>
                                    {choice}
                                </Text>
                            );
                        })}
                    </View>
                );
            })}

            <Text testID="total" style={styles.score}>
                Score: {score} / {data.length}
            </Text>
        </ScrollView>
    );

}

export default function App(){
    return(
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Start">
                    {(props) => (
                        <View style={styles.container}>
                            <Text style={styles.title}> Quiz App</Text>
                            <Button
                                title="Start Quiz"
                                onPress={() =>
                                    props.navigation.navigate("Question", {
                                        data: questionData,
                                        index: 0,
                                        answers: []
                                    })
                                }
                            />
                        </View>
                    )}
                </Stack.Screen>

                <Stack.Screen name="Question" component={Question}/>
                <Stack.Screen name="Summary" component={Summary}/>
            </Stack.Navigator>
        </NavigationContainer>
    );

}


//Styles

const styles = StyleSheet.create({
    container: {
        padding: 15,
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    prompt: {
        marginBottom: 10
    },
    title: {
        fontSize: 24,
        marginBottom: 10
    },
    correct: {
        fontWeight:'bold'
    },
    incorrect:{
        textDecorationLine:'line-through',
        color: 'red'
    },
    score:{
        marginTop: 15
    },
    questionBlock:{
        marginBottom: 15
    },
    buttonChoice: {
        padding: 15,
        marginVertical: 6,
        backgroundColor: "#fff",
        marginBottom: 10
    },

    selectedChoice: {
        backgroundColor: "#4da3ff",
        borderColor: "#1f78ff",
        marginBottom: 10
    },

    choiceText:{
        fontSize: 15
    },
    sumContainer:{
        alignItems: "center",
        padding: 15
    },
    sumTitle:{
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 10
    },

});