import dbConnect from "../lib/db";
import User from "../lib/models/User";

async function migrate() {
  await dbConnect();
  const result = await User.updateMany(
    { role: { $exists: false } },
    { $set: { role: 'user' } }
  );
  console.log(`Updated ${result.modifiedCount} users with default role.`);
  process.exit(0);
}

migrate().catch(err => {
  console.error(err);
  process.exit(1);
});
