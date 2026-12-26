import connectDb from "@/db/connectdb"
import NextAuth from "next-auth"
import GithubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import User from "@/models/User"

export const authOptions = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        await connectDb()

        const user = await User.findOne({ username: credentials.username })
        if (!user) {
          throw new Error("No user found with this username")
        }

        if (!user.password) {
          throw new Error("This account uses Google or GitHub login")
        }

        const isValid = await bcrypt.compare(credentials.password, user.password)
        if (!isValid) {
          throw new Error("Incorrect password")
        }

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.username,
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account.provider === "credentials") {
        return true
      }
      if (account.provider === "github" || account.provider === "google") {
        await connectDb()
        const currentUser = await User.findOne({ email: user.email })
        if (!currentUser) {
          await User.create({
            email: user.email,
            username: user.email.split("@")[0],
          })
        }
        return true
      }
      return false
    },
    async session({ session }) {
      await connectDb()
      const dbUser = await User.findOne({ email: session.user.email })
      if (dbUser) {
        session.user.name = dbUser.username
      }
      return session
    },
  },
})

export { authOptions as GET, authOptions as POST }