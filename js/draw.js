/**
 * =====================================
 * DRAW MODULE
 * =====================================
 */
const Draw = (() => {

    function perform(participants) {

        validateParticipants(participants);

        const assignments =
            generateAssignments(
                participants
            );

        const result = [];

        participants.forEach(
            (participant, index) => {

                result.push({
                    name: participant,
                    secretFriend:
                        assignments[index]
                });

            }
        );

        return result;
    }

    function generateAssignments(
        participants
    ) {

        let assignments;
        let valid = false;

        while (!valid) {

            assignments =
                shuffle(
                    [...participants]
                );

            valid =
                participants.every(
                    (
                        participant,
                        index
                    ) =>
                        participant !==
                        assignments[index]
                );

        }

        return assignments;
    }

    function shuffle(array) {

        for (
            let i =
                array.length - 1;
            i > 0;
            i--
        ) {

            const j =
                Math.floor(
                    Math.random() *
                    (i + 1)
                );

            [
                array[i],
                array[j]
            ] =
            [
                array[j],
                array[i]
            ];

        }

        return array;
    }

    function validateParticipants(
        participants
    ) {

        if (
            participants.length < 2
        ) {

            throw new Error(
                "Se requieren al menos 2 participantes."
            );

        }

        const uniqueParticipants =
            new Set(
                participants.map(
                    p =>
                        p.toLowerCase()
                )
            );

        if (
            uniqueParticipants.size !==
            participants.length
        ) {

            throw new Error(
                "Hay participantes duplicados."
            );

        }

    }

    return {
        perform
    };

})();