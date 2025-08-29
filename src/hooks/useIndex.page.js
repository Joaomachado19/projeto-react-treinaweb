import { useState } from "react";
export function useIndex() {
    const [text, setText] = useState("");
    const [tweetList, setTweetList] = useState([]);
    const maxLength = 125;
    const tweet = {
        date: new Date(),
        text: text,
        user: {
            name: 'João Machado',
            username: '@joaomachado',
            picture: 'https://github.com/Joaomachado19.png',
        }
    }


    function onTextChange(event) {
        const text = event.target.value;
        if (text.length <= maxLength) {
            setText(text);
        }
    }
    function sendTweet() {
        setTweetList([...tweetList, tweet]);
    }

    return {
        text,
        onTextChange,
        maxLength,
        sendTweet,
        tweetList
    }
}