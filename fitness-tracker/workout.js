document.addEventListener('DOMContentLoaded', () => {
  const muscleSelect = document.getElementById('muscleSelect');
  const exercisesContainer = document.getElementById('exercisesContainer');
  const logForm = document.getElementById('logForm');
  const inputExerciseName = document.getElementById('exerciseName');
  const inputSets = document.getElementById('sets');
  const inputReps = document.getElementById('reps');

  let selectedExercise = null;

  async function fetchExercises(muscle) {
    try {
      let url = 'https://exercisedb.p.rapidapi.com/exercises';
      if (muscle) {
        url = `https://exercisedb.p.rapidapi.com/exercises/bodyPart/${muscle}`;
      }
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'X-RapidAPI-Key': '8dc6d806d3msh2230e80e3640149p1ff6cbjsn347b62ac1eb6',
          'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com'
        }
      });
      const exercises = await res.json();
      return exercises;
    } catch (err) {
      console.error('Error fetching exercises:', err);
      return [];
    }
  }

  function renderExercises(list) {
    exercisesContainer.innerHTML = '';
    list.forEach(ex => {
      const card = document.createElement('div');
      card.classList.add('exercise-card');
      card.innerHTML = `
        <img src="${ex.gifUrl || ex.image}" alt="${ex.name}" />
        <h4>${ex.name}</h4>
        <p>Target: ${ex.target || ex.bodyPart}</p>
      `;
      card.addEventListener('click', () => {
        selectedExercise = ex;
        inputExerciseName.value = ex.name;
      });
      exercisesContainer.appendChild(card);
    });
  }

  muscleSelect.addEventListener('change', async () => {
    const muscle = muscleSelect.value;
    const list = await fetchExercises(muscle);
    renderExercises(list);
  });

  // Initial load (no filter)
  fetchExercises().then(renderExercises);

  logForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!selectedExercise) {
      alert('Please select an exercise first.');
      return;
    }
    const sets = inputSets.value;
    const reps = inputReps.value;
    const exerciseLog = {
      name: selectedExercise.name,
      sets,
      reps
    };
    console.log('Logging workout:', exerciseLog);
    // TODO: save this to your activity list or localStorage / backend
    alert(`Added: ${selectedExercise.name} — ${sets} sets x ${reps} reps`);

    // Reset form
    logForm.reset();
    inputExerciseName.value = '';
    selectedExercise = null;
  });
});
