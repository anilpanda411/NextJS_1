import Link from "next/link"

const users = () => {
  return (
    <div>
      <h1>Users_page</h1>
      <ul className="mt-10">
        <li><Link href="/dashboard/users/1"> users_1</Link></li>
        <li><Link href="/dashboard/users/2"> users_2</Link></li>
        <li><Link href="/dashboard/users/3"> users_3</Link></li>
        <li><Link href="/dashboard/users/4"> users_4</Link></li>
      </ul>  
    </div>



  )
}

export default users