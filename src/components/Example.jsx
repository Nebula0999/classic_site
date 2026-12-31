

const Example = () => {
  return (
    <div className="flex flex-col items-center font-serif p-4 min-h-screen bg-gray-100">
      <h1 className="p-4 m-2 font-serif text-2xl text-black text-center">Example Component</h1>
      <div className="p-4 m-2 bg-green-300 rounded shadow-md w-full">
        <h2 className="text-xl font-bold text-gray-800">Sample Content</h2>
        <p className="text-gray-600 font-bold">This is some sample content for the Example component.</p>
        <p className="text-gray-700">
            Sports and hobbies can have significant effects on people’s lives, influencing their physical health, mental well-being, social relationships, and personal development. 
            On the positive side, participating in sports such as football, running, swimming, or basketball can improve physical fitness, strengthen the body, and reduce the risk of lifestyle-related illnesses. 
            Similarly, hobbies such as reading, painting, gardening, music, or cooking can provide relaxation and opportunities for creativity. Both sports and hobbies may also contribute to better mental health by helping people manage stress, improve their mood, and take breaks from work, school, or other responsibilities. 
            In addition, sports can encourage teamwork, discipline, communication, leadership, and persistence, while hobbies can help individuals develop new skills and discover personal interests. 
            Socially, participating in team sports or group-based hobbies can create friendships, strengthen a sense of belonging, and expose people to different perspectives and cultures. 
            However, these activities can also have negative effects when they are pursued excessively or without balance. Competitive sports, for example, may create pressure to perform, leading to stress, disappointment, conflict, or low self-esteem, particularly when individuals place too much importance on winning. Physical sports also carry the risk of injuries, which can affect a person’s health and ability to work or study. 
            Some hobbies can similarly become time-consuming or expensive, potentially interfering with family responsibilities, education, employment, or financial stability. In extreme cases, excessive involvement in gaming, social activities, or other hobbies may contribute to isolation or unhealthy habits. Furthermore, access to sports and hobbies is not equal for everyone, as equipment, facilities, coaching, transportation, and free time may be limited by income or location. Overall, sports and hobbies can improve quality of life by promoting health, enjoyment, social interaction, and personal growth, but their effects depend on how they are practiced. 
            Maintaining balance, choosing suitable activities, and recognizing personal limitations can help individuals gain their benefits while reducing potential disadvantages.
        </p>
        <div className="flex flex-col justify-between mt-4 p-4 bg-gray-200 rounded shadow-md">
          <h3 className="text-lg font-bold text-gray-800">Hobbies</h3>
          <ul className="list-disc list-inside text-gray-700">
            <li>Reading</li>
            <li>Painting</li>
            <li>Gardening</li>
            <li>Music</li>
            <li>Cooking</li>
          </ul>
        </div>
        <div className="flex flex-col justify-between mt-4 p-4 bg-gray-200 rounded shadow-md">
          <h3 className="text-lg font-bold text-gray-800">Sports</h3>
          <ul className="list-disc list-inside text-gray-700">
            <li>Football</li>
            <li>Running</li>
            <li>Swimming</li>
            <li>Basketball</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Example;