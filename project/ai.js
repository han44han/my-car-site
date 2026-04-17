import { ROBOFLOW_KEY, ROBOFLOW_WORKFLOW, ROBOFLOW_WORKSPACE } from './database.js'

// دالة تشخيص عن طريق النص
export async function diagnoseByText(problem) {
  const response = await fetch(
    `https://detect.roboflow.com/infer/workflows/${ROBOFLOW_WORKSPACE}/${ROBOFLOW_WORKFLOW}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        api_key: ROBOFLOW_KEY,
        inputs: {
          text: problem
        }
      })
    }
  )
  const data = await response.json()
  return data
}

// دالة تشخيص عن طريق الصورة
export async function diagnoseByImage(imageBase64) {
  const response = await fetch(
    `https://detect.roboflow.com/infer/workflows/${ROBOFLOW_WORKSPACE}/${ROBOFLOW_WORKFLOW}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        api_key: ROBOFLOW_KEY,
        inputs: {
          image: { type: 'base64', value: imageBase64 }
        }
      })
    }
  )
  const data = await response.json()
  return data
}