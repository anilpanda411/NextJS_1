import Hello from "@/components/hello"
import Analytics from "@/app/(dashboard)/dashboard/analytics/page"
import Users from "@/app/(dashboard)/dashboard/users/page"

const Home = () => {
  console.log("what type of componenet is it")
  return (
    <main>
           <div className="text-5xl underline">Welcome to Next.Js</div>
           <Hello />
           <Analytics />
           <Users />
    </main>
    
  )
}

export default Home 