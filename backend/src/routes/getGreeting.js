const GREETING = 'Hello world! green';

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING,
    });
};
