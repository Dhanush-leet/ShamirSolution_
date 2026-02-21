import java.io.*;
import java.math.BigInteger;
import java.util.*;

public class Main {

    static class Point {
        BigInteger x;
        BigInteger y;

        Point(BigInteger x, BigInteger y) {
            this.x = x;
            this.y = y;
        }
    }

    public static void main(String[] args) throws Exception {

        Scanner sc = new Scanner(new File("input.json"));
        StringBuilder json = new StringBuilder();

        while (sc.hasNextLine()) {
            json.append(sc.nextLine());
        }
        sc.close();

        String content = json.toString();

        int k = Integer.parseInt(content.split("\"k\":")[1].split(",")[0].trim());

        List<Point> points = new ArrayList<>();

        String[] entries = content.split("\"\\d+\":");

        for (int i = 1; i < entries.length; i++) {

            String block = entries[i];

            String xValue = content.split("\"")[i*2-1];

            BigInteger x = new BigInteger(xValue);

            String baseStr = block.split("\"base\":")[1].split(",")[0]
                    .replace("\"","").trim();

            String valueStr = block.split("\"value\":")[1]
                    .split("}")[0]
                    .replace("\"","").trim();

            int base = Integer.parseInt(baseStr);

            BigInteger y = new BigInteger(valueStr, base);

            points.add(new Point(x, y));
        }

        points.sort(Comparator.comparing(p -> p.x));

        List<Point> selected = points.subList(0, k);

        BigInteger secret = lagrangeAtZero(selected);

        System.out.println(secret);
    }

    static BigInteger lagrangeAtZero(List<Point> points) {

        BigInteger result = BigInteger.ZERO;
        int k = points.size();

        for (int i = 0; i < k; i++) {

            BigInteger xi = points.get(i).x;
            BigInteger yi = points.get(i).y;

            BigInteger numerator = BigInteger.ONE;
            BigInteger denominator = BigInteger.ONE;

            for (int j = 0; j < k; j++) {
                if (i == j) continue;

                BigInteger xj = points.get(j).x;

                numerator = numerator.multiply(xj.negate());
                denominator = denominator.multiply(xi.subtract(xj));
            }

            BigInteger term = yi.multiply(numerator).divide(denominator);
            result = result.add(term);
        }

        return result;
    }
}