# React + TypeScript + Vite

Project: State & Events

# Project Planning

1. Character count

   -count the length of the string including all characters including spaces and line breaks

2. Word count

   -Trim the text to remove leading/trailing spaces.

   -If the text is empty after trimming, the word count should be 0.

   -Otherwise, split the text on whitespace (spaces, line breaks).

   -Ignore any empty pieces and count how many words you get.

3. Reading time

   -Choose a reading speed (200 words per minute.)

- make the time format 0:00, hour:minutes with and extra "0" using .padStart() if single digit

4. Implementing StatsDisplay component UI and logic
5. Create character count logic
6. Create word count logic

# Reflection Questions

1. How did you handle state updates when the text changed?

I used the useState hook to store two pieces of state:
text – the actual text from the <textarea>.
I created a function called handleTextChange(newText: string)
When the user typed in the TextInput, it called onTextChange, which called handleTextChange.
Inside handleTextChange I:
Updated the text state with setText(newText).
Calculated the new character count, word count, and reading time.
Updated the stats state with setStats({ characterCount, wordCount, readingTime }).

Because stats changed, React automatically re-rendered the StatsDisplay component with the new values.

2. What considerations did you make when calculating reading time?

   I decided on a reading speed (words per minute). I used 200 words per minute,
   I first calculated the word count from the text:
   I trimmed the text to remove extra spaces at the beginning and end.
   If the trimmed text wasn’t empty, I split it on whitespace and counted the words.
   Then I calculated reading time in minutes:

readingTime=wordsPerMinute/
wordCount
​

3. How did you ensure the UI remained responsive during rapid text input?
   The calculations I did on every change were very simple: just string length, trim, split, and basic math. There were no heavy loops or network requests.
   I only stored the minimal state I needed (text and stats) and let React handle the re-renders.
   All the work happened inside one small handler function (handleTextChange), so even when I typed quickly, React could update the UI smoothly.
   I also kept the components separated:
   TextInput only cared about the text and the change handler.
   CharacterCounter did the logic.
   StatsDisplay just rendered numbers.
   This separation helped keep each part simple and fast.

4. What challenges did you face when implementing the statistics calculations?

Word counting:
At first, counting words was tricky because of extra spaces and line breaks. If I just used split(" "), I would get empty strings and the word count would be wrong. I fixed it by Trimming the text, Splitting with a regular expression (/\s+/) so it handled multiple spaces and new lines correctly.

Time formatting:
Getting the reading time to look like 0:00 was a bit confusing at first. I solved it by Converting the reading time (in minutes) to total seconds, Breaking it into minutes and seconds, Using padStart(2, "0") so that seconds always had two digits.

Keeping types correct:
I also had to make sure TypeScript types (TextStats, StatsDisplayProps, etc.) matched what each component expected so I didn’t get type errors.

# Acknowledgement

https://www.w3schools.com/jsref/jsref_string_padstart.asp

https://ps-lms.vercel.app/curriculum/se/415/lesson-5

https://ps-lms.vercel.app/curriculum/se/415/lesson-4

https://www.google.com/search?q=%2F+s%2B%2F+regex&oq=%2F%5Cs%2B%2F+&gs_lcrp=EgZjaHJvbWUqBwgBEAAYgAQyBggAEEUYOTIHCAEQABiABDIKCAIQABgKGBYYHjIICAMQABgWGB4yCAgEEAAYFhgeMggIBRAAGBYYHjIICAYQABgWGB4yCAgHEAAYFhgeMggICBAAGBYYHjIKCAkQABgKGBYYHtIBCTQ0NThqMGoxNagCCLACAfEFeKZscCRPMfnxBXimbHAkTzH5&sourceid=chrome&ie=UTF-8
