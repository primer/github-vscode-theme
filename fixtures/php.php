<?php

declare(strict_types=1);

namespace App\Fixtures;

use InvalidArgumentException;
use JsonSerializable;

/**
 * PHPDoc comment.
 */
enum Status: string
{
    case Active = 'active';
    case Archived = 'archived';
}

interface HasName
{
    public function getName(): string;
}

trait Greets
{
    public function greet(): string
    {
        return "Hello, {$this->getName()}!\n";
    }
}

final class User implements HasName, JsonSerializable
{
    use Greets;

    public const MAX_LENGTH = 255;
    private static int $count = 0;

    public function __construct(
        private readonly string $name,
        protected ?string $email = null,
        public Status $status = Status::Active,
    ) {
        if (strlen($name) > self::MAX_LENGTH) {
            throw new InvalidArgumentException('Name is too long');
        }
        self::$count++;
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function jsonSerialize(): array
    {
        return ['name' => $this->name, 'email' => $this->email ?? '', 'status' => $this->status->value];
    }
}

$users = [new User('Mona'), new User(name: 'Hubot', email: 'hubot@example.com')];
$names = array_map(fn (User $user): string => $user->getName(), $users);
$valid = preg_match('/^[\w.]+@[\w.]+$/', 'hubot@example.com') === 1;
$numbers = [42, 0x1F, 0b1010, 1_000, 3.14, true, false, null];

foreach ($users as $index => $user) {
    echo $index . ': ' . $user->greet();
}

$label = match (true) {
    count($users) > 1 => 'many',
    default => 'few',
};

$text = <<<EOT
    Users: {$label}
    Valid: $valid
    EOT;

echo json_encode(compact('names', 'numbers', 'text'), JSON_PRETTY_PRINT);
?>
<p>Inline HTML with <?= htmlspecialchars($label) ?></p>
