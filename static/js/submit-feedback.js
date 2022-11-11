function getInputValues() {
  const form = document.querySelector("form#feedback");
  const name = form.querySelector('input[name="name"]').value;
  const email = form.querySelector('input[name="email"]').value;
  const message = form.querySelector('textarea[name="message"]').value;
  return {
    name,
    email,
    message,
  };
}

function onSubmitFeedback(event) {
  event.preventDefault();
  const values = getInputValues();
  sendFeedback(values);
}

async function postData(url = '', data = {}) {
  const response = await fetch(url, {
    method: 'POST',
    mode: 'cors',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
  return response.json();
}

function sendFeedback(values) {
  /**
   * Here you need to send a POST request to this endpoint https://the-cathedral-server.vercel.app/feedback
   * The first time you send it correctly you will see it in the same link
   * 
   * See here for more technical details https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch#supplying_request_options
   * and here for more information https://github.com/Prepa-Eiffel-x-Grupo-Mind/the-cathedral/pull/17#issuecomment-1308249209
   * 
   * In any case if you have doubts ask me, no worries
   */
  console.log({ values });
  postData('https://the-cathedral-server.vercel.app/feedback/', {
    name: values.name, email: values.email, message: values.message
  }).then((data) => {
    console.log(data);
  }).catch(console.error)
}
