#include <stdio.h>

int main() {
    int n, i, j, x, awt = 0, atat = 0;
    int pp[10], t[10], tat[10], w[10], bt[10], p[10];
    
    printf("Enter the number of processes: ");
    scanf("%d", &n);
    
    printf("Enter the burst time and priority for each process:\n");
    for (i = 0; i < n; i++) {
        printf("\nP[%d]: ", i + 1);
        scanf("%d %d", &bt[i], &pp[i]);
        p[i] = i + 1;
    }
    
    // Sorting based on priority
    for (i = 0; i < n - 1; i++) {
        for (j = i + 1; j < n; j++) {
            if (pp[i] < pp[j]) {
                x = pp[i];
                pp[i] = pp[j];
                pp[j] = x;
                
                x = bt[i];
                bt[i] = bt[j];
                bt[j] = x;
                
                x = p[i];
                p[i] = p[j];
                p[j] = x;
            }
        }
    }
    
    w[0] = 0;
    t[0] = bt[0];
    tat[0] = t[0];
    
    for (i = 1; i < n; i++) {
        w[i] = t[i - 1];
        t[i] = w[i] + bt[i];
        tat[i] = t[i];
        awt += w[i];
        atat += tat[i];
    }
    
    float avgwaittime = (float)awt / n;
    float avgturnaroundtime = (float)atat / n;
    
    printf("\nProcess\tBurst Time\tPriority\tWaiting Time\tTurnaround Time");
    for (i = 0; i < n; i++) {
        printf("\nP[%d]\t%d\t\t%d\t\t%d\t\t%d", p[i], bt[i], pp[i], w[i], tat[i]);
    }
    
    printf("\n\nAverage Waiting Time: %f", avgwaittime);
    printf("\nAverage Turnaround Time: %f", avgturnaroundtime);
    
    return 0;
}
