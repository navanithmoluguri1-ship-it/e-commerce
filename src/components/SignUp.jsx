import React from 'react'
import { useNavigate } from 'react-router-dom'
import cookies from 'js-cookie'

function Signup() {

  const navigate = useNavigate()

  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [cpw, setCpw] = React.useState('')

  function handleChange(event) {
    const { name, value } = event.target

    if (name === "email") {
      setEmail(value)
    } else if (name === "password") {
      setPassword(value)
    } else if (name === "cpw") {
      setCpw(value)
    }
  }

  function handleSubmit() {
    if (!email || !password || !cpw) {
      alert("All fields are required!")
      return
    }

    if (password !== cpw) {
      alert('Password and Confirm Password do not match!')
      return
    }

    const userData = {
      email: email,
      password: password
    }

    const existingUsers = cookies.get('users')

    if (existingUsers) {
      const parsedUsers = JSON.parse(existingUsers)
      parsedUsers.push(userData)
      cookies.set('users', JSON.stringify(parsedUsers), { expires: 7 })
    } else {
      cookies.set('users', JSON.stringify([userData]), { expires: 7 })
    }

    alert(`Signup successful! Email: ${email}`)
    navigate('/signin')
  }

  return (
    <div className="main-content common">
      <table className='border border-gray-300 shadow-xl rounded-lg'>
        <tbody>
          <tr>
            <td className="p-[2vw]" colSpan={2}>
              <h1 className="underline">
                Signup Here
              </h1>
            </td>
          </tr>

          <tr>
            <td className="p-[2vw]">
              <label htmlFor="email">Email:</label>
            </td>
            <td className="p-[2vw] text-left">
              <input
                value={email}
                onChange={handleChange}
                className='border border-gray-500 rounded-md px-4 py-2 text-center focus:outline-none focus:border-yellow-600 focus:ring-1 shadow-lg'
                type="text"
                id="email"
                name="email"
              />
            </td>
          </tr>

          <tr>
            <td className="p-[2vw]">
              <label htmlFor="password">Password:</label>
            </td>
            <td className="p-[2vw] text-left">
              <input
                type="password"
                value={password}
                onChange={handleChange}
                className='border border-gray-500 rounded-md px-4 py-2 text-center focus:outline-none focus:border-yellow-600 focus:ring-1 shadow-lg'
                id="password"
                name="password"
              />
            </td>
          </tr>

          <tr>
            <td className="p-[2vw]">
              <label htmlFor="cpw">Confirm Password:</label>
            </td>
            <td className="p-[2vw] text-left">
              <input
                type="password"
                value={cpw}
                onChange={handleChange}
                className='border border-gray-500 rounded-md px-4 py-2 text-center focus:outline-none focus:border-yellow-600 focus:ring-1 shadow-lg'
                id="cpw"
                name="cpw"
              />
            </td>
          </tr>

          <tr>
            <td className="p-[2vw] text-center" colSpan={2}>
              <button
                onClick={handleSubmit}
                className='bg-indigo-300 text-white px-6 py-3 rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-xl transition duration-300'
              >
                Signup
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Signup