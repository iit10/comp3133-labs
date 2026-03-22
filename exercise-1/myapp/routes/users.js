var express = require('express');
var bodyParser = require('body-parser');
var router = express.Router();

// Configure body-parser middleware for this router.
router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

/* POST users data. */
router.post('/', function(req, res, next) {
  // Log all parameters sent in request body.
  console.log('POST /users body:', req.body);
  console.log('name:', req.body.name);
  console.log('email:', req.body.email);

  res.send('POST received!');
});

module.exports = router;
