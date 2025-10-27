const pool = require('./config/database');

async function testDatabase() {
  try {
    console.log('Testing database connection...');
    
    // Test basic connection
    const result = await pool.query('SELECT NOW() as current_time');
    console.log('✅ Database connected successfully');
    console.log('Current time:', result.rows[0].current_time);
    
    // Test if slots table exists
    const slotsCheck = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'slots'
      );
    `);
    
    if (slotsCheck.rows[0].exists) {
      console.log('✅ Slots table exists');
      
      // Get slots count
      const slotsCount = await pool.query('SELECT COUNT(*) FROM slots');
      console.log('Slots count:', slotsCount.rows[0].count);
      
      // Test inserting a slot
      const testSlot = await pool.query(`
        INSERT INTO slots (name, type, capacity, start_time, end_time, start_date, recurrence_rule)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING id, name
      `, ['Test Slot', 'class', 10, '09:00', '10:00', '2024-01-01', 'none']);
      
      console.log('✅ Test slot created:', testSlot.rows[0]);
      
      // Clean up test slot
      await pool.query('DELETE FROM slots WHERE id = $1', [testSlot.rows[0].id]);
      console.log('✅ Test slot cleaned up');
      
    } else {
      console.log('❌ Slots table does not exist');
    }
    
  } catch (error) {
    console.error('❌ Database test failed:', error.message);
  } finally {
    await pool.end();
  }
}

testDatabase();
